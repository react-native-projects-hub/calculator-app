import { Fonts } from '@/constants/theme';
import { globalStyles } from '@/styles/global-styles';
import React from 'react';
import { Text, type TextProps } from 'react-native';

interface props extends TextProps {
    variant?: 'h1' | 'h2'
    children?: string;
}

export const ThemeText = ({ children, variant, ...propRest }: props) => {
    return (
        <Text style={[
            { color: 'white', fontFamily: Fonts.mono },
            variant === 'h1' && globalStyles.mainResult,
            variant === 'h2' && globalStyles.subResult
        ]}
            {...propRest}
            numberOfLines={1}
            adjustsFontSizeToFit
        >
            {children}
        </Text>
    )
}