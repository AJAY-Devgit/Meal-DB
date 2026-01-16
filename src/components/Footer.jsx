import "./Footer.css";
const Footer = () => {
    const date = new Date();
  return (
    <footer> &copy; {date.getFullYear()}</footer>
  )
}

export default Footer