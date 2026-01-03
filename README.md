# Newsfeed portal (Django + React)
It's a FullStack Application of newsfeed portal, consisting of backend on Django REST Framework and frontend on React.
The application is fully containerized using Docker.

## Requirements
To run this project on your machine, you must have the following installed:
- Docker
- Docker Compose

## 1. Initial build and project launch
The following steps need to be perforned once the first time you install the app on a new device.

### Step 1: Building Docker images
Open a terminal in the root folder of the project (where the `docker-compose.yml` file is located) and run the command to build all necessary images:

```bash
docker-compose build
```

This command may take a few minutes as it downloads the base images and installs all dependencies for the backend and frontend.

### Step 2: Creating tables in a database
Now that the images are ready, we need to start a database container and create the table structure described in Django models.

```bash
docker-compose up -d db
```

This command will only start the database service in the background. Wait 10-15 secondes for PostgreSQL to initialize.
Then run the migration command:

```bash
docker-compose run --rm backend python manage.py migrate
```

#### Troubleshooting: error `permission denied` for `entrypoint.sh`

If you get a `permission denied` error for `entrypoint.sh` when running `docker-compose run` or `docker-compose up`,
it means the script has lost execution permissions.
To fix this, run the following command in the terminal:

```bash
chmod +x backend/entrypoint.sh
```

After that run again the command that caused the error.

### Step 3: Initial loading of news
The project comes with a set of news for initial filling. To load them into the database, run the following command:

```bash
docker-compose run --rm -v "$(pwd)/news_data:/app/news_data_to_import" backend python manage.py load_news /app/news_data_to_import
```

The script will scan the news_folder and add all found news to the database.

### Step 4: Superuser creation (optional)
If you want to access the Django admin panel, create a superuser:

```bash
docker-compose run --rm backend python manage.py createsuperuser
```

Follow the instructions in the terminal to set your login and password.

### Step 5: Run the entire application
Now everything is ready for a full launch. Run:

```bash
docker-compose up
```

This command will start al the services. You will see logs from all containers in your terminal.

#### Access for App
- main website (React): http://localhost:8080
- Admin-panel (Django): http://localhost:8001/admin/

## 2. Everyday usage
Once you have performed the initial build, use the following commands to start and stop the aplication daily.

#### Launching the application
To launch all the services in the background (detached mode):

```bash
docker-compose up -d
```

The application will be available at the same adresses. You can close the terminal, and the containers will continue to work.

#### View logs
If the application is running in the background, you can view its logs:

```bash
docker-compose logs -f
```

(Press Ctrl+C to quit the log viewing mode)

#### Stopping the application
To stop all the services:

```bash
docker-compose down
```

This command will stop and remove the containers, but will not affect the data in the database (postgres_data) and the uploaded media files (media_data), as they are stored in named volumes. The next time you run (```docker-compose up -d```), all your added news will be there.

#### Clearing the data (if you want to start from scratch)
If you want to completely reset the application to its original state, removing all added news and media files, use the command:

```bash
docker-compose down --volumes
```

After this, you will need to follow steps 1.2 - 1.5 from the initial assembly instructions again.