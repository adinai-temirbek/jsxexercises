const user = {
    name: "Aida",
    age: 19,
    group: "FE-01"
};

<UserProfile {...user} />

<UserProfile name={user.name} age={user.age} group={user.group} />
