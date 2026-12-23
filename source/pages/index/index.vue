<template>

	<view class="page">

		<!-- 背景光斑 -->
		<view class="bg"></view>

		<view class="bg2"></view>

		<!-- 主体 -->
		<view class="container">

			<!-- logo -->
			<view class="logo-box animate">

				<view class="title">
					SWJTI
				</view>

				<view class="sub">
					交格状态检测系统
				</view>

			</view>

			<!-- slogan -->
			<view class="slogan">

				测测你在胶带的精神状态人格

			</view>

			<!-- meme -->
			<view class="meme">

				作者有话说

				<br/>

				快来开隐藏款吧^^

			</view>

			<!-- 按钮 -->
			<button
				class="startBtn"
				@click="start"
			>

				开始测试

			</button>

			<!-- 小字 -->
			<view class="tips">

				共 25 题｜预计耗时 2 分钟

			</view>

			<!-- footer -->
			<view class="footer">

				<view>
					祝母校130周年快乐
				</view>

				<view>
					本测试由已毕业但没完全毕业的野生DC同学提供
				</view>

				<view>
					在精神状态稳定时制作完成
				</view>

				<view>
					仅供娱乐 不代表学校立场
				</view>

			</view>

		</view>

	</view>

</template>

<script setup>

/*
	开始测试
*/

const start = ()=>{

	uni.navigateTo({

		url:'/pages/test/test'

	})

}

</script>

<style scoped>

page{

	background:#f7fff9;

}

/* 页面 */

.page{

	min-height:100vh;

	position:relative;

	overflow:hidden;

	background:
	linear-gradient(
		180deg,
		#f7fff9 0%,
		#eefff5 45%,
		#e2fff0 100%
	);

}

/* 背景 */

.bg{

	position:fixed;

	top:-220rpx;

	right:-220rpx;

	width:700rpx;

	height:700rpx;

	border-radius:50%;

	background:rgba(92,255,177,.28);

	filter:blur(140rpx);

	z-index:0;

}

.bg2{

	position:fixed;

	bottom:-260rpx;

	left:-260rpx;

	width:760rpx;

	height:760rpx;

	border-radius:50%;

	background:rgba(77,231,200,.18);

	filter:blur(160rpx);

	z-index:0;

}

/* 主体 */

.container{

	position:relative;

	z-index:2;

	min-height:100vh;

	display:flex;

	flex-direction:column;

	justify-content:center;

	align-items:center;

	padding:
		80rpx
		40rpx
		160rpx;

	box-sizing:border-box;

	text-align:center;

}

/* logo */

.logo-box{

	width:100%;

	padding:
		60rpx
		40rpx;

	border-radius:40rpx;

	background:rgba(255,255,255,.6);

	backdrop-filter:blur(30rpx);

	border:1px solid rgba(255,255,255,.8);

	box-shadow:
		0 20rpx 60rpx rgba(0,0,0,.08);

}

/* 动画 */

.animate{

	animation:float 3s ease-in-out infinite;

}

@keyframes float{

	0%{
		transform:translateY(0);
	}

	50%{
		transform:translateY(-10rpx);
	}

	100%{
		transform:translateY(0);
	}

}

/* 标题 */

.title{

	font-size:110rpx;

	font-weight:900;

	letter-spacing:10rpx;

	color:#19c37d;

	line-height:1;

}

/* 副标题 */

.sub{

	margin-top:24rpx;

	font-size:30rpx;

	color:#666;

	letter-spacing:4rpx;

}

/* slogan */

.slogan{

	margin-top:60rpx;

	font-size:44rpx;

	font-weight:900;

	line-height:1.5;

	color:#111;

}

/* meme */

.meme{

	margin-top:40rpx;

	padding:
		34rpx
		40rpx;

	border-radius:30rpx;

	background:rgba(255,255,255,.55);

	backdrop-filter:blur(20rpx);

	border:1px solid rgba(255,255,255,.7);

	font-size:32rpx;

	line-height:1.8;

	font-weight:700;

	color:#2f513f;

	box-shadow:
		0 10rpx 30rpx rgba(0,0,0,.05);

}

/* 按钮 */

.startBtn{

	margin-top:80rpx;

	width:100%;

	height:110rpx;

	line-height:110rpx;

	border:none;

	border-radius:999rpx;

	font-size:36rpx;

	font-weight:900;

	color:white;

	background:
	linear-gradient(
		135deg,
		#5cffb1,
		#2fe0b8
	);

	box-shadow:
		0 18rpx 40rpx rgba(60,255,170,.35);

	transition:.25s;

}

.startBtn:active{

	transform:scale(.97);

}

/* tips */

.tips{

	margin-top:28rpx;

	font-size:24rpx;

	color:#7a7a7a;

	letter-spacing:2rpx;

}

/* footer */

.footer{

	position:fixed;

	left:0;

	bottom:40rpx;

	width:100%;

	text-align:center;

	font-size:22rpx;

	line-height:42rpx;

	color:#8a8a8a;

	opacity:.7;

	padding:
		0
		40rpx;

	box-sizing:border-box;

}

</style>