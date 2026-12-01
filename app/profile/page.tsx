//this is file is used to display the personal information of the user after he successfully login
import { auth } from "@/auth";
import ProfileDisplay from "@/components/Profile";
import { redirect } from "next/navigation";

export default async function Profile() {
    const info = await auth(); //use the auth() from auth.js to fetch the data of the user

    //if we do not get the data, then redirect that user to the home page
    if (!info?.user) {
        redirect("/");
    }

    //if we get the data, then organize the data into the same type as our UserProps,
    //so that it matches what ProfileDisplay expects and can be passed to it as a prop
    const user = {
        name: info.user.name || "",
        picture: info.user.image || "",
        email: info.user.email || undefined,
    };

    //send the organized user info to the corresponding component to deal with (display)
    return <ProfileDisplay user={user}/>;
}