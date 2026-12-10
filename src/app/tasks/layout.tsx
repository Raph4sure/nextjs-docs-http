export default function Layout({children}: {children: React.ReactNode}) {
    return (
        <section>
            <h2 className="text-3xl text-blue-600">This is All Task Layout</h2>
            {children}
        </section>
    );
}