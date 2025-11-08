export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-64px)] bg-background text-foreground py-10">
      {children}
    </div>
  );
}
