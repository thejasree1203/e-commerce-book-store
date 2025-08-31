# Blog Management System

A modern, full-stack web application built with FastAPI that combines blog management and an online bookstore. This project features user authentication, blog post management, book cataloging, shopping cart functionality, and an intuitive web interface.

## 🚀 Features

### Core Functionality
- **User Management**: Secure user registration, authentication, and profile management
- **Blog System**: Create, read, update, and delete blog posts with categories
- **Bookstore**: Comprehensive book catalog with search and filtering
- **Shopping Cart**: Add books to cart and manage purchases
- **Admin Panel**: Administrative controls for user and content management
- **Responsive Design**: Modern, mobile-friendly web interface

### Technical Features
- **FastAPI Backend**: High-performance Python web framework
- **MongoDB Database**: NoSQL database for flexible data storage
- **JWT Authentication**: Secure token-based authentication system
- **Password Security**: Bcrypt hashing for user passwords
- **Email Integration**: Password reset and notification system
- **Docker Support**: Containerized deployment with Docker Compose
- **Static File Serving**: CSS, JavaScript, and image management

## 🛠️ Tech Stack

- **Backend**: FastAPI, Python 3.8+
- **Database**: MongoDB
- **Authentication**: JWT, Bcrypt
- **Frontend**: HTML5, CSS3, JavaScript
- **Templates**: Jinja2
- **Containerization**: Docker, Docker Compose
- **Dependencies**: See [requirements.txt](requirements.txt)

## 📋 Prerequisites

- Python 3.8 or higher
- MongoDB database (local or cloud)
- Docker and Docker Compose (optional)

## 🚀 Installation

### Prerequisites Check

Before starting the installation, ensure you have the following installed:

```bash
# Check Python version (3.8+ required)
python --version

# Check if pip is available
pip --version

# Check if Git is installed
git --version

# Check Docker (for Docker deployment option)
docker --version
docker-compose --version
```

### Option 1: Local Development

#### Step 1: Clone the Repository
```bash
# Clone the repository
git clone <your-repo-url>
cd Blog-Management-System

# Verify the project structure
ls -la
```

#### Step 2: Set Up Python Environment
```bash
# Create a virtual environment
python -m venv venv

# Activate the virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Verify activation (you should see (venv) in your terminal)
# Upgrade pip to latest version
pip install --upgrade pip
```

#### Step 3: Install Dependencies
```bash
# Install all required packages
pip install -r requirements.txt

# Verify installations
pip list
```

#### Step 4: Database Setup
```bash
# Install MongoDB (if not already installed)
# On Windows: Download from https://www.mongodb.com/try/download/community
# On macOS: brew install mongodb-community
# On Ubuntu: sudo apt-get install mongodb

# Start MongoDB service
# On Windows: MongoDB runs as a service
# On macOS: brew services start mongodb-community
# On Ubuntu: sudo systemctl start mongod

# Verify MongoDB is running
mongo --version
# or
mongosh --version
```

#### Step 5: Environment Configuration
```bash
# Create environment file
# On Windows:
copy .env.example .env
# On macOS/Linux:
cp .env.example .env

# Edit the .env file with your configuration
# On Windows:
notepad .env
# On macOS/Linux:
nano .env
```

**Required Environment Variables:**
```env
# MongoDB Configuration
MONGO_URI=mongodb://localhost:27017/your_database_name
MONGO_DB=your_database_name

# Security Keys
SECRET_KEY=your_super_secret_key_here_make_it_long_and_random
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
COOKIE_NAME=access_token

# Password Reset
RESET_SECRET=another_super_secret_key_for_password_reset
RESET_EXPIRE_MINUTES=30

# Email Configuration (Gmail)
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_gmail_app_password
```

**Generate Secure Keys:**
```bash
# Generate a secure secret key (Python)
python -c "import secrets; print(secrets.token_urlsafe(32))"

# Generate a secure reset secret
python -c "import secrets; print(secrets.token_urlsafe(32))"
```

#### Step 6: Database Initialization
```bash
# Create the database and collections
python -c "
from config.db import get_database
db = get_database()
print('Database connection successful!')
print('Available collections:', db.list_collection_names())
"
```

#### Step 7: Run the Application
```bash
# Development mode with auto-reload
uvicorn main:app --reload --host 0.0.0.0 --port 8000

# Production mode
uvicorn main:app --host 0.0.0.0 --port 8000

# With custom port
uvicorn main:app --reload --host 0.0.0.0 --port 8080
```

#### Step 8: Verify Installation
```bash
# Check if the application is running
curl http://localhost:8000/
# or open in browser: http://localhost:8000/

# Check API documentation
# Open in browser: http://localhost:8000/docs
```

### Option 2: Docker Deployment

#### Step 1: Clone and Navigate
```bash
# Clone the repository
git clone <your-repo-url>
cd Blog-Management-System

# Verify Docker files exist
ls -la | grep -E "(Dockerfile|docker-compose)"
```

#### Step 2: Configure Environment Variables
```bash
# Edit docker-compose.yml with your configuration
# On Windows:
notepad docker-compose.yml
# On macOS/Linux:
nano docker-compose.yml
```

**Update these values in docker-compose.yml:**
```yaml
environment:
  - MONGO_URI=your_mongodb_connection_string
  - MONGO_DB=your_database_name
  - SECRET_KEY=your_secret_key
  - RESET_SECRET=your_reset_secret
  - EMAIL_USER=your_email@gmail.com
  - EMAIL_PASSWORD=your_app_password
```

#### Step 3: Build and Run with Docker
```bash
# Build the Docker image
docker build -t blog-management-system .

# Run with Docker Compose
docker-compose up -d

# Check running containers
docker ps

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

#### Step 4: Verify Docker Deployment
```bash
# Check if containers are running
docker ps

# Test the application
curl http://localhost:8000/

# View container logs
docker-compose logs app
```

### Option 3: Quick Start (Minimal Setup)

For developers who want to get started quickly:

```bash
# Clone and setup
git clone <your-repo-url>
cd Blog-Management-System

# Create virtual environment
python -m venv venv
venv\Scripts\activate  # Windows
# source venv/bin/activate  # macOS/Linux

# Install dependencies
pip install -r requirements.txt

# Create minimal .env file
echo "MONGO_URI=mongodb://localhost:27017/blogdb" > .env
echo "MONGO_DB=blogdb" >> .env
echo "SECRET_KEY=quickstart_secret_key_change_in_production" >> .env
echo "ALGORITHM=HS256" >> .env
echo "ACCESS_TOKEN_EXPIRE_MINUTES=30" >> .env
echo "COOKIE_NAME=access_token" >> .env
echo "RESET_SECRET=quickstart_reset_secret_change_in_production" >> .env
echo "RESET_EXPIRE_MINUTES=30" >> .env

# Run the application
uvicorn main:app --reload
```

### Troubleshooting Common Issues

#### Python Environment Issues
```bash
# If virtual environment activation fails
# On Windows:
venv\Scripts\activate.bat
# On macOS/Linux:
source venv/bin/activate

# If pip is not found
python -m pip install --upgrade pip
```

#### MongoDB Connection Issues
```bash
# Check if MongoDB is running
# On Windows:
net start MongoDB
# On macOS:
brew services start mongodb-community
# On Ubuntu:
sudo systemctl status mongod

# Test MongoDB connection
mongosh --host localhost --port 27017
```

#### Port Already in Use
```bash
# Check what's using port 8000
# On Windows:
netstat -ano | findstr :8000
# On macOS/Linux:
lsof -i :8000

# Kill the process or use a different port
uvicorn main:app --reload --port 8001
```

#### Docker Issues
```bash
# Clean up Docker containers and images
docker system prune -a

# Rebuild Docker image
docker-compose down
docker-compose build --no-cache
docker-compose up -d
```

The application will be available at `http://localhost:8000` (or your custom port)

## 📁 Project Structure

```
Blog-Management-System/
├── config/                 # Configuration files
│   ├── auth_deps.py       # Authentication dependencies
│   └── db.py             # Database configuration
├── models/                # Data models
│   ├── user.py           # User model
│   ├── blogpost.py       # Blog post model
│   └── book.py           # Book model
├── routes/                # API routes
│   ├── user.py           # User management routes
│   ├── blog.py           # Blog post routes
│   ├── books.py          # Book management routes
│   ├── cart.py           # Shopping cart routes
│   ├── profile.py        # User profile routes
│   └── admin.py          # Admin panel routes
├── static/                # Static files
│   ├── css/              # Stylesheets
│   ├── js/               # JavaScript files
│   └── images/           # Image assets
├── templates/             # HTML templates
├── main.py               # FastAPI application entry point
├── requirements.txt       # Python dependencies
├── docker-compose.yml     # Docker configuration
└── Dockerfile            # Docker image definition
```

## 🔧 Configuration

### Database Setup
- Ensure MongoDB is running and accessible
- Create a database for the application
- Update the `MONGO_URI` in your environment variables

### Email Configuration
- Set up Gmail App Password for email functionality
- Update `EMAIL_USER` and `EMAIL_PASSWORD` in environment variables

### Security
- Generate a strong `SECRET_KEY` for JWT tokens
- Use a unique `RESET_SECRET` for password reset functionality

## 🚀 Usage

### Starting the Application
```bash
# Development mode
uvicorn main:app --reload --host 0.0.0.0 --port 8000

# Production mode
uvicorn main:app --host 0.0.0.0 --port 8000
```

### API Endpoints
The application provides RESTful API endpoints for:
- User authentication and management
- Blog post CRUD operations
- Book catalog management
- Shopping cart operations
- User profile management
- Administrative functions

### Web Interface
Access the web interface at `http://localhost:8000` to:
- Register and login to your account
- Create and manage blog posts
- Browse the book catalog
- Add books to your shopping cart
- Manage your user profile

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: Bcrypt encryption for user passwords
- **Role-based Access Control**: User and admin role management
- **Secure Headers**: CSRF protection and secure cookie handling
- **Input Validation**: Pydantic models for data validation

## 🐳 Docker Support

The project includes Docker configuration for easy deployment:

```bash
# Build and run
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

## 📝 API Documentation

Once the application is running, you can access:
- **Interactive API docs**: `http://localhost:8000/docs`
- **ReDoc documentation**: `http://localhost:8000/redoc`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you encounter any issues or have questions:
- Check the [Issues](https://github.com/yourusername/Blog-Management-System/issues) page
- Create a new issue with detailed information
- Contact the development team

## 🙏 Acknowledgments

- FastAPI community for the excellent web framework
- MongoDB for the flexible NoSQL database
- All contributors who helped improve this project

---

**Happy Blogging and Book Shopping! 📚✍️**
