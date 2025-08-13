import Link from 'next/link'

export default function NotFound() {
    return (
        <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 p-6 text-center">
            <h2 className="text-3xl font-bold">Page not found</h2>
            <p className="text-gray-600">The page you are looking for doesn’t exist or was moved.</p>
            <Link href="/" className="btn-primary">Back to home</Link>
        </div>
    )
}

