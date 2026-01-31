export default function UnauthorizedPage() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-gray-900 dark:text-white mb-4">
          403
        </h1>
        <p className="text-2xl text-gray-700 dark:text-gray-300 mb-4">
          Unauthorized Access
        </p>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          You don't have permission to access this resource.
        </p>
        <a
          href="/products"
          className="btn btn-primary"
        >
          Go Back to Products
        </a>
      </div>
    </div>
  );
}
