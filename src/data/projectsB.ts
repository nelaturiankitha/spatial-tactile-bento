import type { Project } from "./types";

/**
 * Real projects on the account, described at the scale they actually are.
 * Everything below was verified from the repo contents (files, configs, dependency versions).
 * No metrics, outcomes, or deployment claims are stated unless the repo shows them.
 */

export const PROJECT: Project[] = [
  {
    id: "charandevsecops",
    title: "Inventory System (Docker + Elastic Beanstalk)",
    category: "Containerised web app · Deployments",
    description:
      "Django inventory app — CRUD for products with cost, quantity and sales — containerised and deployed through AWS Elastic Beanstalk with a CodePipeline buildspec.",
    tech: ["Django", "Python", "Docker", "PostgreSQL", "Gunicorn", "Nginx", "GitHub Actions", "Elastic Beanstalk", "CodePipeline"],
    tags: [
      { tone: "sky", label: "Django" },
      { tone: "emerald", label: "Docker" },
      { tone: "amber", label: "Beanstalk" },
    ],
    caseStudy: [
      {
        heading: "What it is",
        body: "A product-inventory app with a list view, per-product detail, add/edit/delete, and a derived sales figure (cost × quantity sold). Authentication is required for every view. Single Inventory model plus an update form.",
      },
      {
        heading: "Container and runtime",
        body: "Dockerfile builds on python:3.11-slim, installs requirements, copies the app, and serves through gunicorn bound to 0.0.0.0:8000. The entrypoint runs migrations before starting the server.",
      },
      {
        heading: "Deployment path",
        body: "buildspec.yml (AWS CodeBuild) installs dependencies and runs the static analysis step; the .ebextensions/django.config sets the WSGI path for Elastic Beanstalk. The deployed host is a us-east-1 RDS PostgreSQL instance.",
      },
      {
        heading: "Honest scope",
        body: "This is a working demo app, not a production system: settings still carry a hard-coded Django secret key, DEBUG is on, ALLOWED_HOSTS is a wildcard, and no automated tests are committed. It is evidence of containerising a Django app and wiring a build-and-deploy pipeline, not of running a hardened service.",
      },
    ],
    github: "https://github.com/nelaturiankitha/charandevsecops",
  },
  {
    id: "flaskaaptry1",
    title: "Flask Notes App (AWS CodeBuild buildspec)",
    category: "Flask app · CI config",
    description:
      "Small Flask notes application with authentication (users, notes, login) and a CodeBuild buildspec prepared for deployment. Complete but deliberately small: SQLite, in-memory-free ORM, session login.",
    tech: ["Flask", "Flask-SQLAlchemy", "Flask-Login", "SQLite", "SQLAlchemy", "CodeBuild", "Pylint"],
    tags: [
      { tone: "violet", label: "Flask" },
      { tone: "emerald", label: "SQLAlchemy" },
      { tone: "amber", label: "CodeBuild" },
    ],
    caseStudy: [
      {
        heading: "What it is",
        body: "A Flask app with a User and a Note model (note text plus timestamp), passwords stored hashed with werkzeug (`generate_password_hash`, sha256), login-required routes, and blueprints for views and auth. CRUD is limited to creating notes.",
      },
      {
        heading: "CodeBuild config",
        body: "buildspec.yml installs requirements plus pylint and runs a version check. Note that it pins Java 17 as the runtime even though the app is Python — a leftover from the template, and the buildspec has no actual build or test steps yet, so it declares an artifact rather than executing a pipeline.",
      },
      {
        heading: "Honest scope",
        body: "No live deployment is configured, there are no tests, and the database is a local SQLite file. It shows Flask structure (blueprints, ORM, login) and an attempt at a CodeBuild config — not a deployed product.",
      },
    ],
    github: "https://github.com/nelaturiankitha/flaskaaptry1",
  },
  {
    id: "spring-practice",
    title: "Spring Boot REST practice service",
    category: "Spring Boot · Layered API",
    description:
      "A small Spring Boot 3.2.2 REST service for students: a controller → service → repository layer with JPA persistence to H2 and lombok. Compact CRUD practice, built to learn the Boot structure.",
    tech: ["Java", "Spring Boot", "Spring MVC", "Spring Data JPA", "H2", "Lombok", "Maven"],
    tags: [
      { tone: "emerald", label: "Spring Boot" },
      { tone: "violet", label: "Java" },
      { tone: "sky", label: "JPA" },
    ],
    caseStudy: [
      {
        heading: "What it is",
        body: "Practice project with a Student entity, a Spring Data repository, a service layer and a REST controller under /api (Get/Add/Update/Delete endpoints). Spring Boot 3.2.2 with web, data-jpa and test starters, H2 in-memory by default.",
      },
      {
        heading: "Code structure",
        body: "com.example.practice with controller/model/repo/service packages. The controller injects the service and repository, handles not-found cases with ResponseEntity status codes, and uses lombok in the model.",
      },
      {
        heading: "Honest scope",
        body: "This is a tutorial-shaped CRUD app: one entity, in-memory H2, no authentication, no tests of its own, and a README is absent. It demonstrates a layered Spring Boot structure — the part worth pointing at in an interview — but it is not the 'scalable services' the earlier draft implied.",
      },
    ],
    github: "https://github.com/nelaturiankitha/Java-Spring-boot",
  },
];
