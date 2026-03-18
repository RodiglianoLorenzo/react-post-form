import { useState } from "react"

export default function AppMain() {

    const [formData, setFormData] = useState({
        name: '',
        title: '',
        description: ''
    })

    return (
        <div className="bg-primary">

            <form>
                <label >Autore:
                    <input
                        type="text"
                        name="autore"
                        className="form-control"
                        required
                    />
                </label>

                <label >title:
                    <input
                        type="text"
                        name="title"
                        className="form-control"
                        required
                    />
                </label>

                <div>
                    <label>Content:
                        <textarea
                            name="description"
                            className="form-control"
                            rows="4"
                            required

                        />
                    </label>
                </div>
            </form>
        </div>
    )
}