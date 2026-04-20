# Project: Hackmate (MVP Plan)

## 1. Objective

Hackmate is a platform where users can:
-> Find teammates
-> Create or join projects
-> Collaborate with like-minded people

Focus of MVP: **Enable users to find and join project teams easily.**


## 2. Scope (What we will build)
**Core Features**

**1. User Authentication**
Signup
Login

**2. User Profile**
Name
Skills
Interests
What they are looking for

**3. Project Creation**
Title
Description
Required skills

**4. Discover Projects**
Browse all projects
View details

**5. Join Project**
Request to join
Accept/Reject (basic version optional)


## 3. Database Design (Basic)

**Users:**
id
email
password

**Profiles:**
user_id
skills
interests
looking_for

**Projects:**
id
title
description
required_skills
created_by

**ProjectMembers:**
id
user_id
project_id
role


## 4. Tech-Stack (Let's Discuss)
**1. Backend: FastAPI**
Why? 
It's build for API's (perfect for this project)
Async support (important for scalability)
Automatic docs (Swagger)
Used in modern backend systems

**2. Frontend: React**
React is :
-> Industry standard
-> Teaches component thinking
-> API integration practice
If getting overwhelmed we can start with simple HTML + CSS + Vanilla JS. 
Let's upgrade later!

**3. Database: PostgreSQL**
PostgreSQL = real-world production DB
Learning opporunities:
-> Relationships (VERY important)
-> Query optimization
-> Real backend thinking
We can stick with SQLite if you want but it's not a production grade DB, let's talk!

**4. ORM: SQLAlchemy (Database layer)**
This will help in:
-> Understanding how databases integrate with code
-> Learn abstraction vs raw SQL

**5. Authentication**
Let's start with :
Basic JWT authentication
Later: OAuth (Google login etc)

**6. API Communication**
REST APIs (must learn properly)
Later: WebSockets (for chat feature)

**7. Testing**
Let's keep this optional for now.
Later: pytest (basic level)

**8. DevOps (VERY important later on)**
No need at this stage but later:
-> Docker
-> Deployment

**Final Stack Summary:**
Backend → FastAPI
DB → PostgreSQL
ORM → SQLAlchemy
Frontend → React OR HTML+CSS+JS
Auth → JWT

Add-ons: (Later stages)
Docker
WebSockets
Deployment

**The stack is little heavy to work with but we can do it by not making this huge mistake of "Trying to learn everything at once". Let's go one-step at a time**

**Share your opinions on this stack and I will try sharing the way to Approach this.**

Most Students use Easy stacks, Build basic CRUD apps and learn nothing deeply. But we are building a system-oriented project here.


## 5. API Endpoints (Basic)

**Auth:**
POST /signup
POST /login

**Profile:**
GET /profile
POST /profile

**Projects:**
POST /projects
GET /projects
GET /projects/{id}

**Join:**
POST /projects/{id}/join


## 6. Success Criteria

**MVP is complete when:**
-> User can signup/login
-> User can create profile
-> User can create project
-> Another user can join project