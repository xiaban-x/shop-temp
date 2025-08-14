import Breadcrumbs from "@/components/common/Breadcrumbs";
import ModelSelect from "@/components/platform/other/ModelSelect";

// @ts-ignore
export default function modelLayout({children, params: {locale}}) {
    return (
        <div>
            <div className={"flex items-center justify-center"}>
                <ModelSelect></ModelSelect>
            </div>

            {children}
        </div>
    );
}
