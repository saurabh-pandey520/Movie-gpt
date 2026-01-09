import ShimmerCard from "./Shimmercard";

const ShimmerRow = ({ title }) => {
  return (
    <div className="px-6 mb-8">
      <div className="h-6 w-48 mb-4 shimmer rounded" />

      <div className="flex gap-4 overflow-hidden">
        {Array(8)
          .fill("")
          .map((_, index) => (
            <ShimmerCard key={index} />
          ))}
      </div>
    </div>
  );
};

export default ShimmerRow;
