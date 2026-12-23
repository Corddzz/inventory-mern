import { ChevronLeft, Monitor } from "lucide-react";
import { Link } from "react-router";

const LaboratoryDetails = () => {
  return (
    <div className="p-4 w-full h-sc">
      <Link to="/laboratories" className="btn btn-primary btn-sm mt-3 sm:mt-0">
        <ChevronLeft size={16} aria-hidden="true" />
        Back
      </Link>

      <main className="mt-4 p-2">
        <section aria-labelledby="teacher-desk-heading">
          <div className="grid w-full grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 sm:gap-4">
            <div className="h-px w-full bg-neutral/30" aria-hidden="true"></div>
            <h1
              id="teacher-desk-heading"
              className="flex items-center justify-center gap-2 rounded-box border-2 border-dashed border-base-content/25 bg-base-200/60 px-3 py-2 text-center text-base font-semibold text-base-content/70 sm:px-5 sm:text-lg"
            >
              <Monitor size={18} className="shrink-0" aria-hidden="true" />
              <span>Teacher&apos;s Desk</span>
            </h1>
            <div className="h-px w-full bg-neutral/30" aria-hidden="true"></div>
          </div>

          <div className="mt-4 overflow-x-auto rounded-box border border-base-300 bg-base-100 p-3 sm:p-5">
            <div className="grid min-w-max grid-flow-col place-content-center place-items-center gap-6 sm:gap-10">
              <div className="grid grid-flow-col justify-items-center gap-4">
                <div className="flex items-center justify-center card border border-accent-content/20 bg-base-300 px-10 py-8 shadow-sm">
                  <Monitor size={34} className="text-base-content/20" />
                  <p className="text-xs text-base-content/20">Empty</p>
                </div>
                <div className="flex items-center justify-center card border border-accent-content/20 bg-base-300 px-10 py-8 shadow-sm">
                  <Monitor size={34} className="text-base-content/20" />
                  <p className="text-xs text-base-content/20">Empty</p>
                </div>
                <div className="flex items-center justify-center card border border-accent-content/20 bg-base-300 px-10 py-8 shadow-sm">
                  <Monitor size={34} className="text-base-content/20" />
                  <p className="text-xs text-base-content/20">Empty</p>
                </div>
                <div className="flex items-center justify-center card border border-accent-content/20 bg-base-300 px-10 py-8 shadow-sm">
                  <Monitor size={34} className="text-base-content/20" />
                  <p className="text-xs text-base-content/20">Empty</p>
                </div>
                <div className="flex items-center justify-center card border border-accent-content/20 bg-base-300 px-10 py-8 shadow-sm">
                  <Monitor size={34} className="text-base-content/20" />
                  <p className="text-xs text-base-content/20">Empty</p>
                </div>
              </div>
              <div className="grid grid-flow-col justify-items-center gap-2">
                <div className="flex items-center justify-center card border border-accent-content/20 bg-base-300 px-10 py-8 shadow-sm">
                  <Monitor size={34} className="text-base-content/20" />
                  <p className="text-xs text-base-content/20">Empty</p>
                </div>
                <div>nested 2 column 2</div>
                <div>nested 2 column 3</div>
                <div>nested 2 column 4</div>
                <div>nested 2 column 5</div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default LaboratoryDetails;
