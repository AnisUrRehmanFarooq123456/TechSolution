import "./globals.css";

export const metadata = {
  title: "Tech Solution",
  description: "Business Innovation With IT Experts",
};

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
};
export default RootLayout;
