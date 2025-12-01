function NameInput() {
    const [name, setName] = React.useState("");

    return (
        <div>
            <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
            <p>Hello, {name}</p>
        </div>
    );
}
