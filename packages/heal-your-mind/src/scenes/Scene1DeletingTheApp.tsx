import React from 'react';
import {
	AbsoluteFill,
	Easing,
	Interactive,
	interpolate,
	useCurrentFrame,
} from 'remotion';

// Scene 1/10 of the @IHealYourMind series.
//
// Beat sheet (150 frames at 30fps): the closed bin rests, the app icon fades
// in above it, the lid opens to receive it, the icon sinks behind the rim, the
// lid closes gently and the grey-blue doubt seeps back out and dissolves.
//
// The loop is seamless: every animated value at frame 150 equals its frame 0
// value, and the legs that snap an element back to its start (the icon at
// frames 88-100, the cloud at frames 146-150) run while that element is at
// opacity 0, so they are never rendered.
//
// The icon is never masked. It is drawn behind the rim and the body, which are
// static and fully opaque, so it is swallowed by geometry alone from the frame
// its top edge passes y=918.
export const Scene1DeletingTheApp: React.FC = () => {
	const frame = useCurrentFrame();

	return (
		<AbsoluteFill
			name="Scene 1 – Deleting the app"
			style={{
				background: 'linear-gradient(180deg, #F7F5FC 0%, #EAF7F3 100%)',
				fontFamily:
					'-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
			}}
		>
			<Interactive.Div
				name="Doubt cloud"
				style={{
					position: 'absolute',
					left: 360,
					top: 868,
					width: 360,
					height: 224,
					opacity: interpolate(
						frame,
						[0, 78, 98, 130, 146, 150],
						[0, 0, 1, 1, 0, 0],
						{
							extrapolateLeft: 'clamp',
							extrapolateRight: 'clamp',
							easing: [
								Easing.linear,
								Easing.bezier(0.42, 0, 0.58, 1),
								Easing.linear,
								Easing.bezier(0.42, 0, 0.58, 1),
								Easing.linear,
							],
						},
					),
					scale: interpolate(
						frame,
						[0, 78, 128, 146, 150],
						[0.9, 0.9, 1, 1, 0.9],
						{
							extrapolateLeft: 'clamp',
							extrapolateRight: 'clamp',
							output: 'perceptual-scale',
							easing: [
								Easing.linear,
								Easing.bezier(0.42, 0, 0.58, 1),
								Easing.linear,
								Easing.linear,
							],
						},
					),
					translate: interpolate(
						frame,
						[0, 78, 140, 146, 150],
						['0px 0px', '0px 0px', '0px -380px', '0px -380px', '0px 0px'],
						{
							extrapolateLeft: 'clamp',
							extrapolateRight: 'clamp',
							easing: [
								Easing.linear,
								Easing.bezier(0.42, 0, 0.58, 1),
								Easing.linear,
								Easing.linear,
							],
						},
					),
				}}
			>
				<svg viewBox="0 0 360 224" style={{width: 360, height: 224}}>
					<defs>
						<linearGradient
							id="heal-your-mind-doubt-cloud"
							gradientUnits="userSpaceOnUse"
							x1="180"
							y1="12"
							x2="180"
							y2="205"
						>
							<stop offset="0%" stopColor="#C7CFDE" />
							<stop offset="100%" stopColor="#AEB9CE" />
						</linearGradient>
					</defs>
					<g fill="url(#heal-your-mind-doubt-cloud)">
						<rect x="62" y="119" width="250" height="86" rx="43" />
						<circle cx="170" cy="86" r="74" />
						<circle cx="259" cy="119" r="50" />
						<circle cx="96" cy="133" r="47" />
					</g>
				</svg>
				<Interactive.Div
					name="Question mark"
					style={{
						position: 'absolute',
						left: 0,
						top: 55,
						width: 360,
						height: 100,
						lineHeight: '100px',
						textAlign: 'center',
						fontSize: 100,
						fontWeight: 600,
						color: '#4A4066',
					}}
				>
					?
				</Interactive.Div>
			</Interactive.Div>
			<Interactive.Div
				name="Bin lid"
				style={{
					position: 'absolute',
					left: 320,
					top: 862,
					width: 440,
					height: 56,
					borderRadius: 28,
					background: 'linear-gradient(180deg, #9EE6CF 0%, #8FC9F2 100%)',
					transformOrigin: '0px 56px',
					rotate: interpolate(
						frame,
						[0, 18, 44, 68, 98, 150],
						['0deg', '0deg', '-24deg', '-24deg', '0deg', '0deg'],
						{
							extrapolateLeft: 'clamp',
							extrapolateRight: 'clamp',
							easing: [
								Easing.linear,
								Easing.bezier(0.42, 0, 0.58, 1),
								Easing.linear,
								Easing.bezier(0.42, 0, 0.58, 1),
								Easing.linear,
							],
						},
					),
				}}
			>
				<Interactive.Div
					name="Lid knob"
					style={{
						position: 'absolute',
						left: 178,
						top: -18,
						width: 84,
						height: 20,
						borderRadius: '10px 10px 0px 0px',
						background: '#9EE6CF',
					}}
				/>
			</Interactive.Div>
			<Interactive.Div
				name="App icon"
				style={{
					position: 'absolute',
					left: 420,
					top: 400,
					width: 240,
					height: 240,
					borderRadius: 62,
					background: 'linear-gradient(160deg, #C9B8F5 0%, #F7C6DC 100%)',
					opacity: interpolate(
						frame,
						[0, 6, 24, 76, 84, 150],
						[0, 0, 1, 1, 0, 0],
						{
							extrapolateLeft: 'clamp',
							extrapolateRight: 'clamp',
							easing: [
								Easing.linear,
								Easing.bezier(0.42, 0, 0.58, 1),
								Easing.linear,
								Easing.linear,
								Easing.linear,
							],
						},
					),
					scale: interpolate(
						frame,
						[0, 26, 80, 88, 100, 150],
						[1, 1, 0.88, 0.88, 1, 1],
						{
							extrapolateLeft: 'clamp',
							extrapolateRight: 'clamp',
							output: 'perceptual-scale',
							easing: [
								Easing.linear,
								Easing.bezier(0.42, 0, 0.58, 1),
								Easing.linear,
								Easing.linear,
								Easing.linear,
							],
						},
					),
					translate: interpolate(
						frame,
						[0, 26, 80, 88, 100, 150],
						[
							'0px 0px',
							'0px 0px',
							'0px 600px',
							'0px 600px',
							'0px 0px',
							'0px 0px',
						],
						{
							extrapolateLeft: 'clamp',
							extrapolateRight: 'clamp',
							easing: [
								Easing.linear,
								Easing.bezier(0.42, 0, 0.58, 1),
								Easing.linear,
								Easing.linear,
								Easing.linear,
							],
						},
					),
				}}
			>
				<Interactive.Div
					name="Camera lens"
					style={{
						position: 'absolute',
						left: 71,
						top: 71,
						width: 98,
						height: 98,
						borderRadius: 49,
						background: '#F7F5FC',
					}}
				/>
				<Interactive.Div
					name="Camera lens pupil"
					style={{
						position: 'absolute',
						left: 97,
						top: 97,
						width: 46,
						height: 46,
						borderRadius: 23,
						background: 'linear-gradient(160deg, #9EE6CF 0%, #8FC9F2 100%)',
					}}
				/>
				<Interactive.Div
					name="Camera flash"
					style={{
						position: 'absolute',
						left: 170,
						top: 44,
						width: 24,
						height: 24,
						borderRadius: 12,
						background: '#F7F5FC',
					}}
				/>
			</Interactive.Div>
			<Interactive.Div
				name="Bin rim"
				style={{
					position: 'absolute',
					left: 295,
					top: 918,
					width: 490,
					height: 32,
					borderRadius: 16,
					background: 'linear-gradient(180deg, #9EE6CF 0%, #8FC9F2 100%)',
				}}
			/>
			<Interactive.Div
				name="Bin body"
				style={{
					position: 'absolute',
					left: 340,
					top: 944,
					width: 400,
					height: 396,
					borderRadius: '26px 26px 130px 130px',
					background: 'linear-gradient(180deg, #8FC9F2 0%, #C9B8F5 100%)',
				}}
			/>
			<Interactive.Div
				name="Handle"
				style={{
					position: 'absolute',
					left: 0,
					top: 128,
					width: 1080,
					textAlign: 'center',
					fontSize: 36,
					fontWeight: 500,
					letterSpacing: 1.5,
					color: '#4A4066',
				}}
			>
				@IHealYourMind
			</Interactive.Div>
		</AbsoluteFill>
	);
};
