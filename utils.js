export function displayTeamWithRoles(members, roles) {
    const append = (tag, text) => {
        const element = document.createElement(tag);
        element.textContent = text;
        document.body.appendChild(element);
    };
    if (members.length !== roles.length) append("p", "Some might miss roles");
    append("h2", "Team simulation");
    members.forEach((member, i) => append("p", `${i + 1}. ${member} - ${roles[i] || "No role"}`));
}
