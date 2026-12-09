import ContactButton from "../ContactButton";
const ContactBar = () => {
    return(<section className="flex gap-2 justify-center">
        <ContactButton text={"GitHub"} variant={"github"}/>
        <ContactButton text={"LinkedIn"} variant={"linkedin"}/>
        <ContactButton text={"Resume"} variant={"resume"}/>
    </section>)
}
export default ContactBar;