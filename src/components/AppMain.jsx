import { useState } from "react"

export default function AppMain() {

    const [formData, setFormData] = useState({
        name: '',
        title: '',
        description: '',
        updates: false
    })

    const handleSubmite = async (e) => {
        e.preventDefault();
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
                        name="name"
                        className="form-control"
                        required
                        value={formData.name}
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
                        name="description"
                        className="form-control"
                        rows="4"
                        required
                        value={formData.description}
                        onChange={handleInputSubmite}
                    />
                </div>

                <div>
                    <input
                        type="checkbox"
                        name="updates"
                        id="updates"
                        checked={formData.updates}
                        onChange={handleInputSubmite}
                    />
                    <label>Did u wonna render public you Content</label>
                </div>

                <button type="submit">Submit</button>
            </form >
        </div >
    )
}