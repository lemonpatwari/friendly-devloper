import type {Route} from "./+types";
import {Form} from "react-router";
import {comment} from "postcss";

export async function action({request,}: Route.ActionArgs) {
    let formData = await request.formData();
    let fullName = formData.get("fullName");
    let email = formData.get("email");
    let subject = formData.get("subject");
    let message = formData.get("message");

    // 🛑 Required field validation
    const errors: Record<string, string> = {};

    if (!fullName) errors.fullName = "Full name is required.";
    if (!email) errors.email = "Email is required.";
    if (!subject) errors.subject = "Subject is required.";
    if (!message) errors.message = "Message is required.";

    // ✉️ Optional: simple email format check
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errors.email = "Please enter a valid email address.";
    }

    if (Object.keys(errors).length > 0) {
        return {errors};
    }

    const data = {
        fullName,
        email,
        subject,
        message
    }

    return {message:'Form submitted successfully', data};


    // let project = await fakeDb.updateProject({title});
    // return project;
}

const ContactPage = ({actionData}: Route.ComponentProps) => {
    const errors = actionData?.errors || {};
    return (
        <section className="max-w-5xl mx-auto bg-gray-900 py-12 px-6">
            <h2 className="text-3xl font-bold text-white mb-8 text-center">
                Contact me
            </h2>

            {actionData?.message ? (
                <div className="mb-6 p-4 bg-green-600 text-white rounded-lg text-center">
                    {actionData.message}
                </div>
            ) : null}

            <Form method="post">
                <div className="mb-6">
                    <label htmlFor="fullName" className="block text-white text-lg mb-2">
                        Full Name
                    </label>
                    <input
                        type="text"
                        id="fullName"
                        name="fullName"
                        className="w-full px-4 py-2 border border-gray-700 rounded-lg bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Your Full Name"
                    />
                    {errors.fullName && (
                        <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>
                    )}
                </div>

                <div className="mb-6">
                    <label htmlFor="email" className="block text-white text-lg mb-2">
                        Email
                    </label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        className="w-full px-4 py-2 border border-gray-700 rounded-lg bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="you@example"

                    />
                    {errors.email && (
                        <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                    )}
                </div>

                <div className="mb-6">
                    <label htmlFor="subject" className="block text-white text-lg mb-2">
                        Subject
                    </label>
                    <input
                        type="text"
                        id="subject"
                        name="subject"
                        className="w-full px-4 py-2 border border-gray-700 rounded-lg bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Your Subject"

                    />
                    {errors.subject && (
                        <p className="text-red-500 text-sm mt-1">{errors.subject}</p>
                    )}
                </div>

                <div className="mb-6">
                    <label htmlFor="message" className="block text-white text-lg mb-2">
                        Message
                    </label>
                    <textarea
                        id="message"
                        name="message"
                        rows={5}
                        className="w-full px-4 py-2 border border-gray-700 rounded-lg bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Your message..."

                    ></textarea>
                    {errors.message && (
                        <p className="text-red-500 text-sm mt-1">{errors.message}</p>
                    )}
                </div>

                <div className="mb-6">
                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-300 cursor-pointer"
                    >
                        Send Message
                    </button>
                </div>
            </Form>
        </section>
    );
};

export default ContactPage;
