import { useState } from "react"

export default function AppMain() {

    const [formData, setFormData] = useState({
        author: '',
        title: '',
        body: '',
        public: false
    })

    const handleSubmite = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(
                'https://67c5b4f3351c081993fb1ab6.mockapi.io/api/posts',
                {
                    method: 'POST',
                    headers: { 'Content-type': 'application/json' },
                    body: JSON.stringify(formData)
                }
            )

            const data = await response.json()

            console.log("Post creato:", data)

        } catch (error) {
            console.error("Error", error)
        }

    }

    function handleInputSubmite(e) {
        const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value

        setFormData({ ...formData, [e.target.name]: value })
    }

    return (
        <div className="">
            <h2>Create Your New Post</h2>
            <form onSubmit={handleSubmite}>
                <div>
                    <label >Autore: </label>
                    <input
                        type="text"
                        name="author"
                        className="form-control"
                        required
                        value={formData.author}
                        onChange={handleInputSubmite}
                    />
                </div>

                <div>
                    <label >title:</label>
                    <input
                        type="text"
                        name="title"
                        className="form-control"
                        required
                        value={formData.title}
                        onChange={handleInputSubmite}
                    />
                </div>

                <div>
                    <label>Content: </label>
                    <textarea
                        name="body"
                        className="form-control"
                        rows="4"
                        required
                        value={formData.body}
                        onChange={handleInputSubmite}
                    />
                </div>

                <div>
                    <input
                        type="checkbox"
                        name="public"
                        id="updates"
                        checked={formData.public}
                        onChange={handleInputSubmite}
                    />
                    <label>Did u wonna render public you Content</label>
                </div>

                <button type="submit">Submit</button>
            </form >
        </div >
    )
}