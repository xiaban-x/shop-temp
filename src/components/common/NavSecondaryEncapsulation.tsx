import {useTranslations} from "next-intl";
import Nav from "@/components/common/Nav";

export default function NavSecondaryEncapsulation(){
    const t = useTranslations('homePage')
    const dropdownData = [
        {
            label: `${t('model')}`,
            items: [
                { label: 'Model 1', key: '/model/character/format/price/score' },
                { label: 'Model 2', key: '/model/character/format/price/score' },
                { label: 'Model 3', key: '/model/character/format/price/score' },
            ],
        },
        {
            label: `${t('plugin')}`,
            items: [
                { label: 'Plugin 1', key: '/plugin/plugin1' },
                { label: 'Plugin 2', key: '/plugin/plugin1' },
                { label: 'Plugin 3', key: '/plugin/plugin1' },
            ],
        },
        {
            label: `${t('chartletTexture')}`,
            items: [
                { label: 'Plugin 1', key: 'chartlet/chartlet1' },
                { label: 'Plugin 2', key: 'chartlet/chartlet2' },
                { label: 'Plugin 3', key: 'chartlet/chartlet3' },
            ],
        },
        {
            label: `${t('mapDiagram')}`,
            items: [
                { label: 'Plugin 1', key: 'diagram/plugin1' },
                { label: 'Plugin 2', key: 'diagram/plugin2' },
                { label: 'Plugin 3', key: 'diagram/plugin3' },
            ],
        },
        {
            label: `${t('sundry')}`,
            items: [
                { label: 'Plugin 1', key: '/sundry/sundry1' },
                { label: 'Plugin 2', key: '/sundry/sundry2' },
                { label: 'Plugin 3', key: '/sundry/sundry3' },
            ],
        },
        {
            label: `${t('customizedServiceNav')}`,
            items: [
                { label: 'Plugin 1', key: 'customize/customize1' },
                { label: 'Plugin 2', key: 'customize/customize2' },
                { label: 'Plugin 3', key: 'customize/customize3' },
            ],
        },
    ];
    return(
        <Nav dropdownData={dropdownData}></Nav>
    )
}
