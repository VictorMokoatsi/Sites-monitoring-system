# from django.shortcuts import render

# Create your views here.
from django.shortcuts import render, redirect
from django.contrib.auth.models import User
from django.contrib.auth import authenticate, login, logout
from django.contrib import messages

# for Forgot password
from django.core.mail import send_mail
import random

def register(request):
    if request.method == "POST":
        first_name = request.POST['first_name']
        last_name = request.POST['last_name']
        email = request.POST['email']
        password = request.POST['password']
        confirm_password = request.POST['confirm_password']

        if password != confirm_password:
            messages.error(request, "Passwords do not match!")
            return redirect('register')

        if User.objects.filter(username=email).exists():
            messages.error(request, "Email already registered!")
            return redirect('register')

        user = User.objects.create_user(
            username=email,
            first_name=first_name,
            last_name=last_name,
            email=email,
            password=password
        )
        user.save()
        messages.success(request, "Account created successfully! Please login.")
        return redirect('login')

    return render(request, "register.html")


def login_user(request):
    if request.method == "POST":
        email = request.POST['email']
        password = request.POST['password']

        user = authenticate(username=email, password=password)
        if user is not None:
            login(request, user)
            messages.success(request, f"Welcome {user.first_name}!")
            return redirect('home')
        else:
            messages.error(request, "Invalid credentials!")
            return redirect('login')

    return render(request, "login.html")


def logout_user(request):
    logout(request)
    messages.success(request, "Logged out successfully.")
    return redirect('login')


def home(request):
    return render(request, "home.html")

def forgot_password(request):
    if request.method == "POST":
        email = request.POST.get("email")
        otp = str(random.randint(100000, 999999))  # generate 6-digit OTP
        
        # Save OTP in session
        request.session['reset_email'] = email
        request.session['otp'] = otp  

        # Send OTP email
        send_mail(
            subject="Your Password Reset OTP",
            message=f"Your OTP is: {otp}",
            from_email="yourapp@example.com",
            recipient_list=[email],
            fail_silently=False,
        )

        messages.success(request, "OTP sent to your email.")
        return redirect("verify_otp")  # must always return a response

    # ✅ This ensures a response is always returned
    return render(request, "forgot_password.html")

def otp(request):
    if request.method == "POST":
        entered_otp = request.POST.get("otp")
        saved_otp = request.session.get("otp")

        if entered_otp == saved_otp:
            messages.success(request, "OTP Verified! Please reset your password.")
            return redirect("reset_password")
        else:
            messages.error(request, "Invalid OTP. Try again.")
            return redirect("otp")

    # For GET request, just render the OTP page
    return render(request, "otp.html")