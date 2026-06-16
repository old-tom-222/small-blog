from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime


# ===== User Schemas =====
class UserCreate(BaseModel):
    username: str
    email: str
    password: str


class UserLogin(BaseModel):
    username: str
    password: str


class UserOut(BaseModel):
    id: int
    username: str
    email: str
    created_at: datetime

    model_config = {"from_attributes": True}


class Token(BaseModel):
    access_token: str
    token_type: str


# ===== Post Schemas =====
class PostCreate(BaseModel):
    title: str
    content: str


class PostUpdate(BaseModel):
    title: Optional[str] = None
    content: Optional[str] = None


class PostOut(BaseModel):
    id: int
    title: str
    content: str
    created_at: datetime
    updated_at: datetime
    author_id: int
    author: UserOut

    model_config = {"from_attributes": True}


class PostListOut(BaseModel):
    id: int
    title: str
    created_at: datetime
    updated_at: datetime
    author_id: int
    author: UserOut
    comment_count: int = 0

    model_config = {"from_attributes": True}


# ===== Comment Schemas =====
class CommentCreate(BaseModel):
    content: str


class CommentOut(BaseModel):
    id: int
    content: str
    created_at: datetime
    author_id: int
    author: UserOut
    post_id: int

    model_config = {"from_attributes": True}
