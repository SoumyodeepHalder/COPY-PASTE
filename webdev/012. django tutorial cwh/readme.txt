# first start a project
django-admin startproject project1

# run server
python manage.py runserver

# create an app
python manage.py startapp app1

# create initial migrations
python manage.py makemigrations
python manage.py migrate

# in settings.py in project folder:
allow all hosts for now
ALLOWED_HOSTS = ["*"]

in settings.py install the app 'app1 > apps.py > class App1Config'
INSTALLED_APPS = [
    'app1.apps.App1Config',

in settings.py define the templates folder
TEMPLATES = [
    {
        'BACKEND': 'django.template.backends.django.DjangoTemplates',
        'DIRS': [BASE_DIR / "templates"],

in settings.py define root static folder
STATIC_URL = "static/"
STATICFILES_DIRS = [BASE_DIR / "static"]
