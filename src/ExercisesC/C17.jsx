function Card({ title, children }) {
    return (
        <div className="card">
            <h3>{title}</h3>
            <div className="card-body">{children}</div>
        </div>
    );
}

function App() {
    return (
        <div>
            <Card title="JSX Topic">
                <p>We are learning JSX today.</p>
            </Card>
        </div>
    );
}