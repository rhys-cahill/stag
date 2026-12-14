# Stag

Stag is a job application assistant designed to make applying for jobs easier and less repetitive.

It gives you one central place to store your career information, CV, skills, qualifications and work experience, then helps you reuse them when completing job applications.

I'm building Stag as a learning project to teach myself full-stack development and cloud engineering. I'm learning each technology step by step as the project needs it, starting with HTML, CSS and JavaScript, then moving on to Python, databases, AI and AWS.

## Live demo

http://stag-site-rhys.s3-website.eu-north-1.amazonaws.com/

## Planned features

- Store your career profile
- Upload CVs and extract information from them
- Analyse job descriptions
- Identify relevant experience and skills for each role
- Generate personalised answers to application questions
- Help complete repetitive application forms
- Autofill application forms across recruitment websites using a browser extension

## Project status

- What's done: homepage, CSS, JavaScript dark mode that's saved between visits, deployed to AWS S3
- What's next: a career profile form

## Roadmap

1. **Homepage** – HTML, CSS and JavaScript 
2. **First deploy** – host the site on AWS S3 
3. **Profile form** – let users enter their career information
4. **Backend** – build an API with Python and FastAPI
5. **Database** – save user profiles with PostgreSQL
6. **Connect it up** – link the frontend to the backend
7. **CV upload** – upload CVs and pull information out of them
8. **AI** – analyse job descriptions and write tailored answers
9. **Dashboard and design** – improve the look and layout
10. **Browser extension** – autofill application forms on job sites

### Cloud and DevOps (alongside the steps above)

- **HTTPS** – add CloudFront so the site is secure
- **Infrastructure as code** – set up AWS with Terraform
- **Automatic deploys** – update the site with GitHub Actions on every push
- **Docker** – package the backend so it runs the same everywhere
- **Hosting** – run the backend and database on AWS
- **Security** – keep secrets out of the code and give each part only the access it needs
- **Monitoring** – track errors and logs with CloudWatch

## How it's deployed

- The site is currently hosted as a static website on AWS S3, with a public-read bucket policy allowing only reading of the files.

## Running locally

Stag is in early development, so there's no working tool yet, only the homepage.
To view it:

1. Clone this repository
2. Open `frontend/index.html` in a web browser