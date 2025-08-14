import Breadcrumbs from "@/components/common/Breadcrumbs";

// @ts-ignore
export default function personalInfoLayout({children, params: {locale}}) {
    return (
        <div>
            <div className={"flex items-center justify-center pt140px"}>
                <Breadcrumbs></Breadcrumbs>
            </div>

            {children}
        </div>
    );
}
