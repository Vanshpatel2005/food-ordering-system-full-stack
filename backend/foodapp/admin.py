from django.contrib import admin

# Register your models here.
# from django.contrib.auth.admin import UserAdmin as BaseUserAdmin

# from django.contrib.auth.models import User
from django.utils.translation import gettext_lazy as _
from .forms import CustomUserChangeForm, CustomUserCreationForm
from .models import History, User, UserInfo


# Remove any import or registration related to custom User model or UserAdmin
# Do not register or customize the default User model here


from .models import Restaurant, Food, Review, Cart, CartItem, Orders, OrderItem


class FoodInline(admin.TabularInline):
    model = Food
    extra = 1


class RestaurantAdmin(admin.ModelAdmin):
    inlines = [FoodInline]


class FoodAdmin(admin.ModelAdmin):
    list_display = ("name", "description", "price", "restaurant", "image")
    search_fields = ("name", "restaurant__name")


admin.site.register(Restaurant, RestaurantAdmin)
admin.site.register(Food)
admin.site.register(Review)
admin.site.register(CartItem)
admin.site.register(Cart)
admin.site.register(Orders)
admin.site.register(OrderItem)
admin.site.register(History)
admin.site.register(UserInfo)
# admin.site.register(User, UserAdmin) # This line is removed as per the edit hint
