const ShimmerHero = () => {
  return (
    <div className="h-[80vh] w-full shimmer relative">
      <div className="absolute bottom-24 left-12">
        <div className="h-10 w-96 mb-4 shimmer rounded" />
        <div className="h-4 w-72 mb-6 shimmer rounded" />
        <div className="flex gap-4">
          <div className="h-10 w-28 shimmer rounded" />
          <div className="h-10 w-28 shimmer rounded" />
        </div>
      </div>
    </div>
  );
};

export default ShimmerHero;
