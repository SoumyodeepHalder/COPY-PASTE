# first start a project
django-admin startproject project1

# run server
python manage.py runserver

# create an app
python manage.py startapp app1

# create initial migrations
python manage.py makemigrations
python manage.py migrate

# in root directory create two folders 'static' and 'templates'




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




# in urls.py in projects folder: redirect to the app1 urls.py file
from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', include('app1.urls')),
]

# create urls.py in app1 folder: redirect to views functions
from django.urls import path
from app1 import views

urlpatterns = [
    path('', views.index, name='home'),
    path('about', views.about, name='about')
]

# in views.py in app1 folder: write req, res functions
from django.shortcuts import render

Create your views here. [comment]
def index(request):
    return render(request, 'index.html')

def about(request):
    return render(request, 'about.html')

# in templates folder: create a base.html and all other files like index.html, about.html
base.html:
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{% block title %}{% endblock title %}</title>
</head>
<body>
    {% block body %}{% endblock body %}
</body>
</html>

index.html:
{% extends "base.html" %}
{% block title %}index page{% endblock title %}
{% block body %}index page body{% endblock body %}

----------------------------------------------------- initialization ends here -----------------------------------------------------------------
now you have a working website with 2 blank pages
next: create input text fields and add them to database
use bootstrap to create ui fast

# base.html: blank page with nav bar
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>{% block title %}{% endblock title %}</title>
    <link
      href="https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.1/dist/css/bootstrap.min.css"
      rel="stylesheet"
      integrity="sha384-B/GM4XqrwHnWXNOWMbloTmrYXZg10cakYGmpfsR/bbzQ6JAJI4ihuyADKLnBgrCe"
      crossorigin="anonymous"
    />
  </head>
  <body>
    <nav
      class="navbar navbar-translucent md:navbar-expand"
      data-bs-theme="dark"
    >
      <div class="container-fluid justify-content-between">
        <a class="navbar-brand" href="#">Navbar</a>
        <ul class="navbar-nav">
          <li class="nav-item">
            <a class="nav-link active" aria-current="page" href="/">Home</a>
          </li>
          <li class="nav-item">
            <a class="nav-link" href="/about">About</a>
          </li>
        </ul>
      </div>
    </nav>

    {% block body %}{% endblock body %}
    <script
      type="module"
      src="https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.1/dist/js/bootstrap.bundle.min.js"
      integrity="sha384-1a/pXj49ZQ1aHEmrJ+gMw1otqoVsYwlEnlD8mIfY2TV03r20Y0CN7uqx1tQogjPL"
      crossorigin="anonymous"
    ></script>
  </body>
</html>
