'use client'

export default function GlobalError({
	error,
	reset,
}: {
	error: Error & { digest?: string }
	reset: () => void
}) {
	return (
		<html lang="zh-CN">
			<body>
				<div className="min-h-screen flex flex-col items-center justify-center gap-4 p-6 text-center">
					<h2 className="text-2xl font-semibold">应用发生错误</h2>
					<p className="text-gray-600">{error.message || '发生未知错误'}</p>
					<button onClick={() => reset()} className="btn-primary">重试</button>
				</div>
			</body>
		</html>
	)
}

