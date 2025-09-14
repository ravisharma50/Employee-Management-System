
const employees = [
  {
    id: 1,
    firstName: "Aarav",
    email: "employee1@example.com",
    password: "123",
    taskNumber: { active: 2, new_task: 1, completed: 1, failed: 0 },
    tasks: [
      {
        title: "Prepare monthly report",
        description: "Summarize team performance and KPIs",
        date: "2025-09-05",
        category: "Reporting",
        active: true,
        new_task: true,
        completed: false,
        failed: false
      },
      {
        title: "Fix login bug",
        description: "Resolve issue with user authentication",
        date: "2025-09-06",
        category: "Development",
        active: true,
        new_task: false,
        completed: false,
        failed: false
      },
      {
        title: "Team sync meeting",
        description: "Weekly project status update",
        date: "2025-09-07",
        category: "Meeting",
        active: false,
        new_task: false,
        completed: true,
        failed: false
      }
    ]
  },
  {
    id: 2,
    firstName: "Isha",
    email: "employee2@example.com",
    password: "123",
    taskNumber: { active: 3, new_task: 1, completed: 1, failed: 1 },
    tasks: [
      {
        title: "Client presentation",
        description: "Prepare slides for client demo",
        date: "2025-09-08",
        category: "Presentation",
        active: true,
        new_task: true,
        completed: false,
        failed: false
      },
      {
        title: "Database optimization",
        description: "Improve query performance",
        date: "2025-09-09",
        category: "Development",
        active: true,
        new_task: false,
        completed: false,
        failed: false
      },
      {
        title: "Code review",
        description: "Review pull requests from team",
        date: "2025-09-10",
        category: "Review",
        active: false,
        new_task: false,
        completed: true,
        failed: false
      },
      {
        title: "Missed deadline task",
        description: "Prepare draft report",
        date: "2025-09-04",
        category: "Reporting",
        active: false,
        new_task: false,
        completed: false,
        failed: true
      },
      {
        title: "Backend deployment",
        description: "Deploy new version to staging",
        date: "2025-09-11",
        category: "Deployment",
        active: true,
        new_task: false,
        completed: false,
        failed: false
      }
    ]
  },
  {
    id: 3,
    firstName: "Rohan",
    email: "employee3@example.com",
    password: "123",
    taskNumber: { active: 1, new_task: 0, completed: 2, failed: 1 },
    tasks: [
      {
        title: "Write unit tests",
        description: "Add test cases for user module",
        date: "2025-09-06",
        category: "Testing",
        active: true,
        new_task: false,
        completed: false,
        failed: false
      },
      {
        title: "Design review meeting",
        description: "UI/UX design discussion",
        date: "2025-09-05",
        category: "Meeting",
        active: false,
        new_task: false,
        completed: true,
        failed: false
      },
      {
        title: "API documentation",
        description: "Update Swagger docs",
        date: "2025-09-07",
        category: "Documentation",
        active: false,
        new_task: false,
        completed: true,
        failed: false
      },
      {
        title: "Missed testing deadline",
        description: "Test payment integration",
        date: "2025-09-03",
        category: "Testing",
        active: false,
        new_task: false,
        completed: false,
        failed: true
      }
    ]
  },
  {
    id: 4,
    firstName: "Priya",
    email: "employee4@example.com",
    password: "123",
    taskNumber: { active: 2, new_task: 2, completed: 0, failed: 1 },
    tasks: [
      {
        title: "Content writing",
        description: "Blog on cloud computing",
        date: "2025-09-12",
        category: "Content",
        active: true,
        new_task: true,
        completed: false,
        failed: false
      },
      {
        title: "Marketing campaign",
        description: "Plan social media ads",
        date: "2025-09-09",
        category: "Marketing",
        active: true,
        new_task: true,
        completed: false,
        failed: false
      },
      {
        title: "Bug tracking cleanup",
        description: "Close old JIRA tickets",
        date: "2025-09-08",
        category: "Management",
        active: false,
        new_task: false,
        completed: false,
        failed: true
      }
    ]
  },
  {
    id: 5,
    firstName: "Kabir",
    email: "employee5@example.com",
    password: "123",
    taskNumber: { active: 2, new_task: 0, completed: 2, failed: 0 },
    tasks: [
      {
        title: "Frontend redesign",
        description: "Update dashboard layout",
        date: "2025-09-06",
        category: "Design",
        active: true,
        new_task: false,
        completed: false,
        failed: false
      },
      {
        title: "Performance review",
        description: "One-on-one with manager",
        date: "2025-09-07",
        category: "Meeting",
        active: false,
        new_task: false,
        completed: true,
        failed: false
      },
      {
        title: "Integration testing",
        description: "Test API with frontend",
        date: "2025-09-08",
        category: "Testing",
        active: true,
        new_task: false,
        completed: false,
        failed: false
      },
      {
        title: "Prepare training session",
        description: "Create slides for workshop",
        date: "2025-09-09",
        category: "Training",
        active: false,
        new_task: false,
        completed: true,
        failed: false
      }
    ]
  }
];




 const admin = [ {
    "id": 1,
    "email": "admin@example.com",
    "password": "123"
  }]



  export const setLocalStorage = ()=>{
    localStorage.setItem('employees',JSON.stringify(employees))
    localStorage.setItem('admin',JSON.stringify(admin))
  }

  export const getLocalStorage = ()=>{
  const employees =  JSON.parse(localStorage.getItem('employees'))
  const admin =  JSON.parse(localStorage.getItem('admin'))

  return {employees, admin}
  

  }


