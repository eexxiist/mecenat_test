export type Post = {
    id: string;
    author: {
        displayName: string;
        avatarUrl: string;
    };
    preview: string;
    body: string;
    coverUrl: string;
    likesCount: number;
    commentsCount: number;
    tier: "free" | "paid";
};

export const getPosts = async (
    cursor?: string
): Promise<{
    data: Post[];
    nextCursor?: string;
}> => {
    const response = await fetch(
        `https://k8s.mectest.ru/test-app/posts?limit=10${
            cursor ? `&cursor=${cursor}` : ""
        }`,
        {
            headers: {
                Authorization: "Bearer 550e8400-e29b-41d4-a716-446655440000",
            },
        }
    );

    if (!response.ok) {
        throw new Error("Ошибка загрузки");
    }

    const json = await response.json();

    return {
        data: json.data.posts,
        nextCursor: json.data.nextCursor,
    };
    // return new Promise((_, reject) => {
    //     setTimeout(() => {
    //         reject("Error");
    //     }, 1000);
    // });
};
