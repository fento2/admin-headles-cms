
type CalendarTableSkeletonProps = {
    count?: number;
};

export const CalendarSkeleton = ({ count = 5 }: CalendarTableSkeletonProps) => {
    return (
        <>
            {Array.from({ length: count }).map((_, idx) => (
                <div key={idx} className="animate-pulse">
                    <div>
                        <div className="h-4 w-32 bg-gray-300 rounded"></div>
                    </div>
                    <div>
                        <div className="h-4 w-24 bg-gray-300 rounded"></div>
                    </div>
                    <div className="flex gap-2">
                        <div className="h-6 w-12 bg-gray-300 rounded"></div>
                        <div className="h-6 w-12 bg-gray-300 rounded"></div>
                    </div>
                </div>
            ))}
        </>
    );
};
