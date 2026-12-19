import { tx } from "./locale";
import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  ArrowUpRight,
  Eye,
  EyeOff,
  UserRound,
  X,
  LockKeyhole,
  ChevronRight,
  Check,
} from "lucide-react";
import "./account.css";
const Context = createContext(null);
export const useAccount = () => useContext(Context);
async function request(action = "session", data) {
  const r = await fetch("/api/auth/" + action, {
    cache: "no-store",
    ...(data
      ? {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        }
      : {}),
  });
  const json = await r.json();
  if (!r.ok) throw Error(json.error || "登录服务暂不可用");
  return json;
}
export function Accounts({ children }) {
  const [session, set] = useState(null),
    [reason, show] = useState(""),
    [err, error] = useState("");
  const pending = useRef(null);
  function complete(result) {
    set(result);
    show("");
    pending.current?.(!!result.user);
    pending.current = null;
  }
  function cancel() {
    show("");
    pending.current?.(false);
    pending.current = null;
  }
  async function refresh() {
    try {
      const data = await request();
      set(data);
      return data;
    } catch {
      error("连接失败，请重试");
      return null;
    }
  }
  useEffect(() => {
    refresh();
    if (new URLSearchParams(location.search).get("login") === "1") {
      history.replaceState(null, "", location.pathname + location.hash);
      show("登录 Design Studio");
    }
    const focus = () => {
      if (!pending.current) refresh();
    };
    addEventListener("focus", focus);
    return () => removeEventListener("focus", focus);
  }, []);
  async function requireLogin(message = "登录后获取源码") {
    const current = session?.user ? await refresh() : null;
    if (current?.user) return true;
    pending.current?.(false);
    show(message);
    return new Promise((resolve) => (pending.current = resolve));
  }
  useEffect(() => {
    const lab = async (e) => {
      if (
        e.data?.type === "frame-export" &&
        window.studioConfig &&
        e.origin === new URL(window.studioConfig.vault).origin &&
        e.source ===
          document.querySelector(".detail .viewport iframe")?.contentWindow
      ) {
        const ok = await requireLogin("登录后导出画面");
        e.source.postMessage({ type: "frame-access", ok }, e.origin);
        return;
      }
      if (
        e.origin !== location.origin ||
        e.source !== document.querySelector("iframe.lab")?.contentWindow ||
        e.data?.type !== "lab-auth"
      )
        return;
      const ok = await requireLogin("登录后复制或下载动效代码");
      e.source.postMessage({ type: "lab-access", ok }, location.origin);
    };
    addEventListener("message", lab);
    return () => removeEventListener("message", lab);
  }, [session?.user?.id]);
  if (!session)
    return (
      <div className="empty">
        {err ? <button onClick={refresh}>{err}</button> : "Design Studio"}
      </div>
    );
  return (
    <Context.Provider
      value={{
        ...session,
        requireLogin,
        refresh,
        logout: async () => {
          await request("logout", {});
          location.replace(location.pathname);
        },
      }}
    >
      {children}
      {reason && (
        <AuthDialog
          reason={reason}
          providers={session.providers}
          finish={complete}
          close={cancel}
        />
      )}
    </Context.Provider>
  );
}
export function AccountButton({ open }) {
  const { user, requireLogin } = useAccount();
  return (
    <button
      className={user ? "memberIcon" : "joinBtn"}
      onClick={() => (user ? open() : requireLogin("登录 Design Studio"))}
      aria-label={user ? "我的账户" : "登录"}
      title={user?.name || "登录或注册"}
    >
      {user ? (
        Array.from(user.name)[0].toUpperCase()
      ) : (
        <>
          <UserRound size={15} />
          {tx("登录")}
        </>
      )}
    </button>
  );
}
function AuthDialog({ reason, providers, finish, close }) {
  const dlg = useRef(),
    pop = useRef();
  const [recover, recovering] = useState(false);
  const [create, toggle] = useState(false),
    [busy, wait] = useState(false),
    [error, hint] = useState(""),
    [visible, see] = useState(false);
  useEffect(() => {
    const d = dlg.current;
    d.showModal();
    let live = true;
    async function check() {
      if (!pop.current) return;
      pop.current = null;
      try {
        const r = await request();
        if (!live) return;
        if (r.user) finish(r);
        else hint("授权未完成，可重新尝试或使用站内账号。");
      } catch {
        hint("连接失败，请稍后重试");
      }
      wait(false);
    }
    const event = (e) => {
      if (
        e.origin === location.origin &&
        e.source === pop.current &&
        e.data?.type === "studio-oauth"
      )
        check();
    };
    const timer = setInterval(() => {
      if (pop.current?.closed) check();
    }, 600);
    window.addEventListener("message", event);
    return () => {
      live = false;
      clearInterval(timer);
      window.removeEventListener("message", event);
      pop.current?.close();
      d.close();
    };
  }, []);
  function start(k) {
    if (!providers[k]) {
      hint(
        (k === "google" ? "Google" : "GitHub") +
          " 登录尚未启用。请使用下方的站内账号。",
      );
      return;
    }
    hint("");
    pop.current = window.open(
      "/api/auth/start/" + k,
      "studio-authorization",
      "popup,width=520,height=680",
    );
    if (pop.current) wait(true);
    else hint("请允许本站打开授权窗口后重试。");
  }
  async function submit(e) {
    e.preventDefault();
    wait(true);
    hint("");
    try {
      const { name, password, recovery } = Object.fromEntries(
        new FormData(e.currentTarget),
      );
      finish(
        await request(recover ? "recover" : create ? "register" : "login", {
          name: name.trim(),
          password,
          recovery,
        }),
      );
    } catch (e) {
      hint(e.message);
    } finally {
      wait(false);
    }
  }
  return (
    <dialog
      className="authCard"
      ref={dlg}
      aria-labelledby="auth-title"
      onKeyDown={(e) => e.stopPropagation()}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
    >
      <button aria-label="关闭登录" className="authX" onClick={close}>
        <X size={18} />
      </button>
      <div className="authBrand">
        <svg viewBox="0 0 42 28" width="29" fill="currentColor">
          <path fillRule="evenodd" d="M1 0 21 10v7L1 27zm5 8v11l10-5.5z" />
          <path d="M22 8 33 1h8l-13 9 12 6-12 10H18l13-9-9-5z" />
        </svg>
        Design Studio
      </div>
      <h2 id="auth-title">
        {tx(recover ? "找回站内账号" : create ? "创建站内账号" : reason)}
      </h2>
      <p>
        {tx(
          "免费浏览设计作品，登录后可同步收藏、管理灵感板并获取授权范围内的代码。",
        )}
      </p>
      <div className="oauthRow">
        <button disabled={busy} onClick={() => start("google")}>
          <svg width="17" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="#4285F4"
              d="M22.6 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6a5 5 0 0 1-2.2 3.3v2.9h3.6a11 11 0 0 0 3.2-8.3"
            />
            <path
              fill="#34A853"
              d="M12 23c3 0 5.5-1 7.4-2.6l-3.6-2.8A6.6 6.6 0 0 1 5.7 14H2v2.9A11 11 0 0 0 12 23"
            />
            <path
              fill="#FBBC05"
              d="M5.7 14a7 7 0 0 1 0-4V7H2a11 11 0 0 0 0 10z"
            />
            <path
              fill="#EA4335"
              d="M12 5.4c1.7 0 3.1.6 4.3 1.7l3.2-3.2A10.7 10.7 0 0 0 12 1 11 11 0 0 0 2 7l3.7 3A6.7 6.7 0 0 1 12 5.4"
            />
          </svg>
          Google{!providers.google && <small>{tx("未启用")}</small>}
        </button>
        <button disabled={busy} onClick={() => start("github")}>
          <svg width="17" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.2.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.4-1.3-1.7-1.3-1.7-1.1-.8.1-.8.1-.8 1.2.1 1.8 1.3 1.8 1.3 1.1 1.8 2.8 1.3 3.5 1 .1-.7.4-1.2.8-1.5-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.3-3.2-.1-.3-.6-1.6.1-3.2 0 0 1-.3 3.3 1.2a12 12 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.7 1.6.2 2.9.1 3.2.8.8 1.3 1.9 1.3 3.2 0 4.7-2.8 5.7-5.5 6 .5.4.8 1.1.8 2.2v3.1c0 .4.2.7.8.6A12 12 0 0 0 12 .3Z" />
          </svg>
          GitHub{!providers.github && <small>{tx("未启用")}</small>}
        </button>
      </div>
      <div className="authDivider">{tx("或使用站内账号")}</div>
      <form onSubmit={submit}>
        <label>
          {tx("用户名")}
          <input
            name="name"
            autoComplete="username"
            required
            minLength={3}
            maxLength={32}
            placeholder={create ? "3 至 32 个字符" : "请输入用户名"}
          />
        </label>
        <label>
          {tx(recover ? "新密码" : "密码")}
          <input
            name="password"
            autoComplete={
              create || recover ? "new-password" : "current-password"
            }
            type={visible ? "text" : "password"}
            minLength={12}
            maxLength={128}
            required
            placeholder={tx("至少 12 个字符")}
          />
          <button
            aria-label={visible ? "隐藏密码" : "显示密码"}
            type="button"
            onClick={() => see(!visible)}
          >
            {visible ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </label>
        {recover && (
          <label>
            {tx("一次性恢复码")}
            <input
              name="recovery"
              required
              autoComplete="off"
              placeholder="在账户设置中预先生成的恢复码"
            />
          </label>
        )}
        {error && <div role="alert">{tx(error)}</div>}
        <button className="authGo" disabled={busy}>
          {tx(
            busy
              ? "请稍候…"
              : recover
                ? "重设密码并登录"
                : create
                  ? "注册并登录"
                  : "登录",
          )}
          <ChevronRight size={17} />
        </button>
      </form>
      <div className="authSwitch">
        {!create && (
          <button
            type="button"
            onClick={() => {
              recovering(!recover);
              hint("");
            }}
          >
            {tx(recover ? "返回登录" : "忘记密码？")}
          </button>
        )}
        {tx(create ? "已有账号？" : "还没有账号？")}
        <button
          disabled={busy}
          onClick={() => {
            recovering(false);
            toggle(!create);
            hint("");
          }}
        >
          {tx(create ? "返回登录" : "注册账号")}
        </button>
      </div>
    </dialog>
  );
}
