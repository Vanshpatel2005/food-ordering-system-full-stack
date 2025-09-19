from django.db import models
from django.contrib.auth.models import User
from django.utils.translation import gettext_lazy as _
from .manager import CustomUserManager
from django.contrib.auth.models import UserManager as DefaultManager

# Create your models here.


# models.py
from django.db import models


class UserInfo(models.Model):
    user = models.OneToOneField(
        User, on_delete=models.CASCADE, related_name="user_info"
    )
    mobile = models.CharField(max_length=10, unique=True)
    address = models.CharField(null=True, blank=True, max_length=100)


class Restaurant(models.Model):
    id = models.IntegerField(primary_key=True)
    name = models.CharField(max_length=255)
    address = models.TextField()

    def __str__(self):
        return self.name


class Food(models.Model):
    id = models.IntegerField(primary_key=True)
    name = models.CharField(max_length=255)
    description = models.TextField()
    price = models.DecimalField(max_digits=10, decimal_places=2)
    restaurant = models.ForeignKey(
        Restaurant, on_delete=models.CASCADE, related_name="foods"
    )
    image = models.ImageField(upload_to="food_images/", blank=True, null=True)
    category = models.CharField(max_length=100, null=True)
    availability = models.BooleanField(default=True)
    ingredients = models.TextField(blank=True, null=True)
    restaurant_info = models.TextField(blank=True, null=True)
    nutrition_info = models.JSONField(blank=True, null=True)

    def __str__(self):
        return self.name


class Review(models.Model):
    food = models.ForeignKey(Food, related_name="reviews", on_delete=models.CASCADE)
    restaurant = models.ForeignKey(
        Restaurant, related_name="reviews", on_delete=models.CASCADE
    )
    rating = models.PositiveIntegerField()
    comment = models.TextField(blank=True, null=True)

    def __str__(self):
        return f"Review for {self.food.name} at {self.restaurant.name} - Rating: {self.rating}"


class Cart(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Cart {self.id} for {self.user.username}"


class CartItem(models.Model):
    cart = models.ForeignKey(Cart, related_name="items", on_delete=models.CASCADE)
    food = models.ForeignKey(Food, on_delete=models.CASCADE)
    quantity = models.PositiveIntegerField(default=1)
    price = models.DecimalField(max_digits=10, decimal_places=2, null=True)
    restaurant = models.ForeignKey(Restaurant, on_delete=models.CASCADE, null=True)

    def get_total_item_price(self):
        return self.quantity * self.price


class Orders(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name="orders")
    cart = models.ForeignKey(Cart, on_delete=models.CASCADE, related_name="orders")
    order_date = models.DateTimeField(auto_now_add=True)
    total = models.DecimalField(max_digits=10, decimal_places=2, null=True)
    status = models.CharField(max_length=20, default="Pending")

    def gettime(self):
        return self.order_date.strftime("%Y-%m-%d %H:%M:%S")


class OrderItem(models.Model):
    order = models.ForeignKey(
        Orders, on_delete=models.CASCADE, related_name="order_items"
    )
    food = models.ForeignKey(Food, on_delete=models.CASCADE)
    quantity = models.PositiveIntegerField()
    price = models.DecimalField(max_digits=10, decimal_places=2)


# 6ed4c727cf0741efbf42881f8e7df7a0
class History(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    item = models.ForeignKey(Food, on_delete=models.SET_NULL, null=True)
    restaurant = models.ForeignKey(Restaurant, on_delete=models.SET_NULL, null=True)
    order_date = models.DateTimeField(auto_now_add=True)
    price = models.DecimalField(max_digits=6, decimal_places=2)
    quantity = models.IntegerField(default=1)

    def __str__(self):
        return f"{self.item.name} ordered by {self.user.username}"
