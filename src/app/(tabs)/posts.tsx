import { getPosts } from "@/services/routes"
import { useEffect, useState } from "react";
import { View } from "react-native"

export function Posts(){
    const [post, setPosts] = useState([])
    useEffect(() => {},[])
    const posts = async() => {
        const result = await getPosts()
        setPosts(result)
    }
    return (
        <View>
            <Text>{post}</Text>
        </View>
    )
}