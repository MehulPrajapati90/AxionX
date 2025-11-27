import { client } from "@/lib/db";
import { z } from "zod";
import { currentUser } from "@clerk/nextjs/server";
import { createUploadthing, type FileRouter } from "uploadthing/next";
import { UploadThingError } from "uploadthing/server";
import { getDbUser } from "@/action/auth";

const f = createUploadthing();

export const ourFileRouter = {

    ProfileImageUploader: f({
        image: {
            maxFileSize: "4MB",
            maxFileCount: 1
        }
    })
        .middleware(async () => {
            const user = await currentUser();
            if (!user) throw new UploadThingError("Unauthorized");
            return { user: user }
        })
        .onUploadComplete(async ({ metadata, file }) => {
            await client.user.update({
                where: {
                    clerkId: metadata.user?.id
                },
                data: {
                    imageUrl: file.url
                }
            })

            return { fileUrl: file.url }
        }),

    UploadPostMedia: f({
        image: {
            maxFileSize: "4MB",
            maxFileCount: 1,
        },
    })
        .middleware(async () => {
            const user = await currentUser();
            if (!user) throw new UploadThingError("Unauthorized");

            return { userId: user.id };
        })
        .onUploadComplete(async ({ metadata, file }) => {
            return {
                url: file.url,
            };
        })

} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;
