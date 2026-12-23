<template>

	<view class="page">

		<!-- 背景 -->
		<view class="bg"></view>

		<view class="bg2"></view>

		<!-- 主体 -->
		<view class="container">

			<!-- 顶部 -->
			<view class="top">

				<view class="mini">

					SWJTI 精神状态检测中...

				</view>

				<!-- 进度 -->
				<view class="progress-box">

					<view class="progress-text">

						第 {{ current + 1 }} 题 / {{ questions.length }} 题

					</view>

					<view class="bar">

						<view
							class="inner"
							:style="{
								width:
								((current + 1) / questions.length) * 100 + '%'
							}"
						></view>

					</view>

				</view>

			</view>

			<!-- 题目卡片 -->
			<view class="card animate">

				<!-- 标题 -->
				<view class="title">

					{{ currentQuestion.title }}

				</view>

				<!-- 小提示 -->
				<view class="tips">

					请选择最符合你精神状态的选项

				</view>

				<!-- 选项 -->
				<view
					class="option"
					v-for="(item,index) in currentQuestion.options"
					:key="index"
					@click="choose(item)"
				>

					{{ item.text }}

				</view>

			</view>

			<!-- 底部 -->
			<view class="footer">

				系统分析中...
				<br/>
				请勿在精神状态不稳定时退出测试

			</view>

		</view>

	</view>

</template>

<script setup>

import { ref , computed } from 'vue'

/*
	导入题库
*/

import questions from '@/data/questions.js'

/*
	当前题号
*/

const current = ref(0)

/*
	答案记录
*/

const answers = ref([])

/*
	当前题目
*/

const currentQuestion = computed(()=>{

	return questions[current.value]

})

/*
	点击选项
*/

const choose = (item)=>{

	/*
		保存答案
	*/

	answers.value.push(item)

	console.log('当前答案：',answers.value)

	/*
		下一题
	*/

	if(current.value < questions.length - 1){

		current.value++

	}else{

		/*
			完成测试
		*/

		finish()

	}

}

/*
	完成测试
*/

const finish = ()=>{

	console.log('最终答案：',answers.value)

	/*
		存储答案
	*/

	uni.setStorageSync(

		'answers',

		answers.value

	)

	/*
		跳转结果页
	*/

	uni.navigateTo({

		url:'/pages/result/result'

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

	padding:
		60rpx
		36rpx
		120rpx;

	box-sizing:border-box;

}

/* 顶部 */

.top{

	margin-top:20rpx;

}

/* mini */

.mini{

	font-size:24rpx;

	color:#7a7a7a;

	letter-spacing:2rpx;

}

/* 进度 */

.progress-box{

	margin-top:26rpx;

}

.progress-text{

	font-size:28rpx;

	font-weight:700;

	color:#19c37d;

	margin-bottom:20rpx;

}

/* 进度条 */

.bar{

	width:100%;

	height:18rpx;

	background:rgba(255,255,255,.65);

	border-radius:999rpx;

	overflow:hidden;

}

.inner{

	height:100%;

	border-radius:999rpx;

	background:
	linear-gradient(
		90deg,
		#5cffb1,
		#2fe0b8
	);

	transition:.35s;

	box-shadow:
		0 6rpx 18rpx rgba(60,255,170,.35);

}

/* 卡片 */

.card{

	margin-top:60rpx;

	padding:50rpx 40rpx;

	border-radius:40rpx;

	background:rgba(255,255,255,.65);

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
		transform:translateY(-8rpx);
	}

	100%{
		transform:translateY(0);
	}

}

/* 标题 */

.title{

	font-size:50rpx;

	line-height:1.6;

	font-weight:900;

	color:#111;

}

/* tips */

.tips{

	margin-top:20rpx;

	font-size:24rpx;

	color:#8a8a8a;

	line-height:1.7;

}

/* 选项 */

.option{

	margin-top:28rpx;

	padding:
		34rpx
		32rpx;

	border-radius:30rpx;

	background:rgba(255,255,255,.75);

	backdrop-filter:blur(20rpx);

	border:1px solid rgba(255,255,255,.9);

	box-shadow:
		0 10rpx 30rpx rgba(0,0,0,.05);

	line-height:1.8;

	font-size:30rpx;

	color:#333;

	font-weight:600;

	transition:.25s;

}

/* 点击 */

.option:active{

	transform:scale(.97);

	background:
	linear-gradient(
			135deg,
			#5cffb1,
			#2fe0b8
	);

	color:white;

}

/* footer */

.footer{

	margin-top:70rpx;

	text-align:center;

	font-size:24rpx;

	line-height:42rpx;

	color:#8a8a8a;

	opacity:.8;

}

</style>