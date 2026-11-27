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
    path('about', views.about, name='about'),
    path('contact', views.contact, name='contact')
]

# in views.py in app1 folder: write req, res functions
from django.shortcuts import render

# Create your views here.
def index(request):
    return render(request, 'index.html')

def about(request):
    return render(request, 'about.html')

def contact(request):
    return render(request, 'contact.html')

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
now you have a working website with 3 blank pages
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
            <a class="nav-link" aria-current="page" href="/">Home</a>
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

# contact page form: using bootstrap
{% extends "base.html" %}
{% block title %}Contact page{% endblock title %}

{% block body %}
<form class="h-100 w-50 mx-auto" method="post" action="/contact">
    {% csrf_token %}
    <div class="mb-3">
      <label for="name" class="form-label">Username</label>
      <input type="text" class="form-control" id="name" name="name" aria-describedby="emailHelp">
    </div>
    <div class="mb-3">
      <label for="exampleInputPassword1" class="form-label">Password</label>
      <input type="password" class="form-control" id="exampleInputPassword1" name="password">
    </div>
    
    <button type="submit" class="btn btn-primary mt-5">Submit</button>
  </form>
{% endblock body %}

# in models.py create a model:
from django.db import models

# Create your models here. [comment] [textfield, datefield is also available other that charfield]
class Contact(models.Model):
    Username=models.CharField(max_length=100)
    Password=models.CharField(max_length=100)


# register your model
from django.contrib import admin
from app1.models import Contact

# Register your models here. [comment]
admin.site.register(Contact)

# make migrations
python maname.py makemigrations
python maname.py migrate

# create super user called admin for logging into amdin panel
python manage.py createsuperuser
put both username and password as 'admin'

# now go to 'localhost:8000/admin" and enter both username and password as 'admin'

# go to contacts page then write and submit form
see if the input is saved in admin panel

--------------------------------------------------- starting new project : todo app ------------------------------------------------------------
# initialize project with minimum settings.py config
in your parent folder right click and open git bash to create project
django-admin startproject project1
python manage.py migrate
python mange.py runserver

# create app1:
python manage.py startapp app1

# in settings.py install the app 'app1 > apps.py > class App1Config'
INSTALLED_APPS = [
    'app1.apps.App1Config',

# in urls.py in projects folder: redirect to the app1 urls.py file
from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', include('app1.urls')),
]


# ui:
<body class="bg-dark text-white">
    <div class="w-50 mx-auto my-5 border border-secondary rounded p-5 bg-dark">
        <form action="/func1" method="post">
            {% csrf_token %}
            <div class="mb-3">
                <label for="exampleInputEmail1" class="form-label">Task Manager Application</label>
                <input type="text" name="name" class="form-control" placeholder="Enter Task here">
            </div>
            <div class="text-center">
                <button type="submit" class="btn btn-primary">Submit</button>
              </div>
        </form>
    </div>
    <div class="w-50 mx-auto">
        {% for employee in employees %}
            <!-- Access your fields using dot notation -->
            <div class="border border-secondary rounded px-3 py-1 mb-1">{{ employee.name }} {{ employee.description }}</div>
        {% empty %}
            <li>No records found.</li>
        {% endfor %}
    </div>
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.0.2/dist/js/bootstrap.bundle.min.js"
        integrity="sha384-MrcW6ZMFYlzcLA8Nl+NtUVF0sA7MsXsP1UyJoMp4YLEuNSfAP+JcXn/tWtIaxVXM"
        crossorigin="anonymous"></script>
</body>
