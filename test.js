let array = [
    {
        title: "project 1",
        skills: ["Java", "Python", "React"]
    },
    {
        title: "project 2",
        skills: ["Java", "Python", ""]
    },
    {
        title: "project 3",
        skills: ["Java", "C++", "React"]
    }
]

const reactProjects = array.filter(project => project.skills.includes("React"))

console.log(reactProjects)
