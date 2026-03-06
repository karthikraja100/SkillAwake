import logo from "@/assets/skill-awake-logo.png";

const Footer = () => {
  return (
    <footer id="footer" className="border-t border-border/30 py-10 px-4">
      <div className="container flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <img src={logo} alt="Skill Awake" className="h-8 w-auto" />
          <p>© 2026 All rights reserved.</p>
        </div>

        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-foreground transition-colors">Contact Us</a>
          <a href="#" className="hover:text-primary transition-colors font-medium text-primary/80">
            Verify Student Certificate
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
