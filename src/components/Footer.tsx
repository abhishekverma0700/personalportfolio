import { Github, Linkedin, Mail, Twitter } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-primary-foreground to-accent bg-clip-text text-transparent">
              Abhishek Verma
            </h3>
            <p className="text-primary-foreground/80">
              Building innovative solutions and driving technological excellence.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {["Home", "Experience", "Projects", "Blog"].map((item) => (
                <li key={item}>
                  <button
                    onClick={() =>
                      document
                        .getElementById(item.toLowerCase())
                        ?.scrollIntoView({ behavior: "smooth" })
                    }
                    className="text-primary-foreground/80 hover:text-accent transition-colors"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Connect</h4>
            <div className="flex gap-4">
              <a
                href="https://github.com/abhishekverma0700"
                className="p-2 bg-primary-foreground/10 rounded-lg hover:bg-accent/20 transition-colors hover:rotate-y-12 hover:rotate-x-6 transform-gpu"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://in.linkedin.com/"
                className="p-2 bg-primary-foreground/10 rounded-lg hover:bg-accent/20 transition-colors hover:rotate-y-12 hover:rotate-x-6 transform-gpu"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="p-2 bg-primary-foreground/10 rounded-lg hover:bg-accent/20 transition-colors hover:rotate-y-12 hover:rotate-x-6 transform-gpu"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="mailto:abhishekverma0700@gmail.com"
                className="p-2 bg-primary-foreground/10 rounded-lg hover:bg-accent/20 transition-colors hover:rotate-y-12 hover:rotate-x-6 transform-gpu"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 text-center">
          <p className="text-primary-foreground/80">
            © {currentYear} | Designed & Managed by Abhishek Verma
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
