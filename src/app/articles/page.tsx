import { ArticlesPage } from "@/features/articles/ArticlesPage"
import { Suspense } from "react"



const Page = () => {
    return (
        <Suspense fallback>
            <ArticlesPage />
        </Suspense>
    )
}
export default Page