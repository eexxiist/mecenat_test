import { makeAutoObservable } from "mobx";

class PostsStore {
    likedPosts = new Set<string>();

    constructor() {
        makeAutoObservable(this);
    }

    toggleLike(postId: string) {
        if (this.likedPosts.has(postId)) {
            this.likedPosts.delete(postId);
        } else {
            this.likedPosts.add(postId);
        }
    }

    isLiked(postId: string) {
        return this.likedPosts.has(postId);
    }
}

export const postsStore = new PostsStore();