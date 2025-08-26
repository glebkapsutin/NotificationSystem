import { useEffect, useRef, useState } from "react";
import * as signalR from "@microsoft/signalr";
import * as React from "react";

export const NotificationComponent = () => {
    const [toasts, setToasts] = useState<{ id: number; message: string; type?: "info" | "success" | "error" }[]>([]);
    const [message, setMessage] = useState<string>("");
    const connectionRef = useRef<signalR.HubConnection | null>(null);
    const BASE_URL = (import.meta as any).env?.VITE_API_BASE ?? "https://localhost:7052";

    useEffect(() => {
        // Единое подключение к SignalR без костылей
        const conn = new signalR.HubConnectionBuilder()
            .withUrl(`${BASE_URL}/notificationHub`)
            .withAutomaticReconnect()
            .build();
        connectionRef.current = conn;

        // Подписываемся ОДИН раз, и снимаем подписку при размонтаже
        const handler = (text: string) => {
            const id = Date.now() + Math.random();
            setToasts((prev) => [...prev, { id, message: text, type: "info" }]);
            // авто‑закрытие через 4 сек
            setTimeout(() => {
                setToasts((prev) => prev.filter((t) => t.id !== id));
            }, 4000);
        };
        conn.on("ReceiveNotification", handler);

        conn.start().catch((err) => console.error(err));

        return () => {
            conn.off("ReceiveNotification", handler);
            conn.stop();
        };
    }, [BASE_URL]);

    return (
        <div>
            <h3>Notifications:</h3>
            <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
                <input
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Введите сообщение"
                    className="input"
                />
                <button
                    onClick={async () => {
                        const url = `${BASE_URL}/api/notifications`;
                        try {
                            const res = await fetch(url, {
                                method: "POST",
                                headers: { "Content-Type": "application/json" },
                                body: JSON.stringify(message || "Test message"),
                            });
                            if (!res.ok) throw new Error("Bad status");
                            setToasts(prev => [...prev, { id: Date.now() + Math.random(), message: "Сообщение отправлено", type: "success" }]);
                        } catch (err) {
                            console.error(err);
                            setToasts(prev => [...prev, { id: Date.now() + Math.random(), message: "Не удалось отправить", type: "error" }]);
                        }
                    }}
                    className="btn btn-primary"
                >
                    Отправить уведомление
                </button>
            </div>
            {/* Toast контейнер */}
            <div
                style={{
                    position: "fixed",
                    top: 16,
                    right: 16,
                    display: "flex",
                    flexDirection: "column",
                    gap: 12,
                    zIndex: 9999,
                }}
            >
                {toasts.map((t) => (
                    <div
                        key={t.id}
                        style={{
                            minWidth: 260,
                            maxWidth: 380,
                            padding: "12px 14px",
                            borderRadius: 10,
                            background: t.type === "success"
                                ? "linear-gradient(135deg, #065f46, #064e3b)"
                                : t.type === "error"
                                    ? "linear-gradient(135deg, #7f1d1d, #581c1b)"
                                    : "linear-gradient(135deg, #1f2937, #111827)",
                            color: "#f9fafb",
                            boxShadow:
                                "0 10px 15px -3px rgba(0,0,0,0.3), 0 4px 6px -2px rgba(0,0,0,0.2)",
                            border: "1px solid rgba(255,255,255,0.1)",
                        }}
                    >
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                            <div style={{ fontWeight: 600 }}>
                                {t.type === "success" ? "Успех" : t.type === "error" ? "Ошибка" : "Уведомление"}
                            </div>
                            <button
                                onClick={() => setToasts((prev) => prev.filter((x) => x.id !== t.id))}
                                style={{
                                    background: "transparent",
                                    color: "#e5e7eb",
                                    border: "none",
                                    cursor: "pointer",
                                    padding: 4,
                                }}
                                aria-label="Закрыть"
                            >
                                ✕
                            </button>
                        </div>
                        <div style={{ opacity: 0.95 }}>{t.message}</div>
                    </div>
                ))}
            </div>
        </div>
    );
};
