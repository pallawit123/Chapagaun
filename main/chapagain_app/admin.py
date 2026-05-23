from django.contrib import admin
from .models import Newspaper, Like, Comment, Share

class NewspaperAdmin(admin.ModelAdmin):
    list_display = ['title', 'author', 'category', 'get_likes', 'get_comments', 'get_shares', 'published_date']
    readonly_fields = ['created_at', 'updated_at']
    fields = ['title', 'author', 'category', 'description', 'featured_image', 'is_breaking_news', 'views', 'bookmark', 'created_at', 'updated_at']
    
    def get_likes(self, obj):
        return obj.like
    get_likes.short_description = 'Likes'
    
    def get_comments(self, obj):
        return obj.comment
    get_comments.short_description = 'Comments'
    
    def get_shares(self, obj):
        return obj.shares
    get_shares.short_description = 'Shares'
    
    def published_date(self, obj):
        return obj.published_date
    published_date.short_description = 'Published'


class LikeAdmin(admin.ModelAdmin):
    list_display = ['newspaper', 'user_id', 'created_at']
    list_filter = ['newspaper', 'created_at']
    readonly_fields = ['created_at']


class CommentAdmin(admin.ModelAdmin):
    list_display = ['newspaper', 'user_id', 'created_at']
    list_filter = ['newspaper', 'created_at']
    readonly_fields = ['created_at']


class ShareAdmin(admin.ModelAdmin):
    list_display = ['newspaper', 'user_id', 'created_at']
    list_filter = ['newspaper', 'created_at']
    readonly_fields = ['created_at']


admin.site.register(Newspaper, NewspaperAdmin)
admin.site.register(Like, LikeAdmin)
admin.site.register(Comment, CommentAdmin)
admin.site.register(Share, ShareAdmin)
