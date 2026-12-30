import LinkForm from "../components/LinkForm.jsx";
function Home(){
    return(
        <div className="min-h-screen bg-gray-100 flex flex-col items-center px-4 py-12 gap-6">
            <h1 className="text-3xl font-bold">URL Shortener</h1>
            <LinkForm/>
        </div>
    )
}

export default Home;