import React from "react";
import { NotificationComponent } from "./components/NotificationComponent";
import "./App.css";

export const App: React.FC = () => {
    return (
        <div>
            <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 24px" }}>
                <div style={{ fontWeight: 700, fontSize: 18 }}>NotificationSystem</div>
                <nav style={{ display: "flex", gap: 16 }}>
                    <a href="#features">Возможности</a>
                    <a href="#try">Попробовать</a>
                    <a href="#about">О проекте</a>
                </nav>
            </header>

            <section style={{ padding: "40px 24px", textAlign: "center" }}>
                <h1 style={{ margin: 0, fontSize: 36 }}>Мгновенные уведомления для вашего приложения</h1>
                <p style={{ opacity: 0.85, marginTop: 8 }}>SignalR • Реальное время • Красивые тосты</p>
                <div style={{ marginTop: 16, display: "flex", gap: 12, justifyContent: "center" }}>
                    <a
                        href="#try"
                        className="btn btn-primary"
                        style={{ textDecoration: "none" }}
                    >
                        Попробовать сейчас
                    </a>
                    <a
                        href="#about"
                        className="btn btn-outline"
                        style={{ textDecoration: "none" }}
                    >
                        Узнать больше
                    </a>
                </div>
            </section>

            <section id="try" style={{ padding: "16px 24px", display: "flex", justifyContent: "center" }}>
                <div className="card" style={{ width: 560 }}>
                    <NotificationComponent />
                </div>
            </section>

            <footer style={{ padding: 24, textAlign: "center", opacity: 0.7 }}>
                © {new Date().getFullYear()} NotificationSystem
            </footer>
        </div>
    );
};

