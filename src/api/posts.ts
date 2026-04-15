export type Post = {
    id: string;
    author: string;
    text: string;
    likes: number;
    comments: number;
};

export const getPosts = async (): Promise<Post[]> => {
    // return new Promise((resolve) => {
    //     setTimeout(() => {
    //         resolve([
    //             {
    //                 id: "1",
    //                 author: "Анна",
    //                 text: "Подготовка к бегу",
    //                 likes: 12,
    //                 comments: 5,
    //             },
    //             {
    //                 id: "2",
    //                 author: "Иван",
    //                 text: "Новая статья",
    //                 likes: 3,
    //                 comments: 1,
    //             },
    //         ]);
    //     }, 1000);
    // });
    return new Promise((_, reject) => {
        setTimeout(() => {
            reject("Error");
        }, 1000);
    });
};
