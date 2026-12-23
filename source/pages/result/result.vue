<template>

	<view class="page">

		<!-- 背景 -->
		<view class="bg"></view>

		<view class="bg2"></view>

		<!-- 页面 -->
		<view class="container">

			<view class="card animate">

				<!-- 顶部小字 -->
				<view class="mini">

					SWJTI 人格检测报告

				</view>

				<!-- 图片 -->
				<image
					class="avatar"
					:src="result.avatar"
					mode="widthFix"
				/>

				<!-- 英文代码 -->
				<view class="code">

					{{ result.code }}

				</view>

				<!-- 中文名 -->
				<view class="name">

					{{ result.name }}

				</view>

				<!-- 描述 -->
				<view class="desc">

					{{ result.desc }}

				</view>

				<!-- 标签 -->
				<view class="tags">

					<view
						class="tag"
						v-for="(item,index) in result.keywords"
						:key="index"
					>

						# {{ item }}

					</view>

				</view>

				<!-- 状态 -->
				<view class="status">

					<view class="status-title">

						SWJTI 系统分析

					</view>

					<view class="status-item">

						<text>胶胶浓度</text>

						<text>{{ swjtuLevel }}%</text>

					</view>

					<view class="status-item">

						<text>精神稳定度</text>

						<text>{{ mentalLevel }}%</text>

					</view>

					<view class="status-item">

						<text>早八存活率</text>

						<text>{{ morningLevel }}%</text>

					</view>

				</view>

				<!-- quote -->
				<view class="quote">

					{{ result.quote }}

				</view>

				<!-- 系统吐槽 -->
				<view class="system">

					{{ randomText }}

				</view>

				<!-- 按钮 -->
				<view class="btn-group">

					<button
						class="share-btn"
						@click="shareResult"
					>

						分享给朋友

					</button>

					<button
						class="save-btn"
						@click="saveImage"
					>

						保存结果图

					</button>

				</view>

				<button
					class="retry-btn"
					@click="restart"
				>

					重新测试

				</button>

				<!-- footer -->
				<view class="footer">

					SWJTI｜西南交大精神状态检测系统

					<br/>

					愿你稳定活到学期末

				</view>

			</view>

		</view>

	</view>

</template>

<script setup>

/*
	导入
*/

import { ref,onMounted } from 'vue'

import { calculateResult } from '@/utils/calculate'

/*
	结果数据
*/

const result = ref({

	code:'',
	name:'',
	desc:'',
	keywords:[],
	quote:'',
	scoreMap:{},
	avatar:''

})

/*
	真实浓度
*/

const swjtuLevel = ref(0)

const mentalLevel = ref(0)

const morningLevel = ref(0)

/*
	系统吐槽
*/

const textList = [

	'系统检测到你长期处于一种“还活着但不多”的状态。',

	'你的人格很稳定，稳定地发疯。',

	'建议你少熬夜，但你应该不会听。',

	'你和西南交大的羁绊浓度已经超标。',

	'你的精神状态疑似被早八永久绑定。',

	'系统分析：还能活。'

]

const randomText = textList[
	Math.floor(Math.random() * textList.length)
]

/*
	页面加载
*/

onMounted(()=>{

	/*
		读取答题记录
	*/

	const answers = uni.getStorageSync('answers') || []

	console.log('答题记录：',answers)

	/*
		计算人格
	*/

	result.value = calculateResult(answers)

	console.log('最终人格：',result.value)

	/*
		获取人格分数
	*/

	const scoreMap = result.value.scoreMap

	/*
		总分
	*/

	let total = 0

	Object.keys(scoreMap).forEach(key=>{

		if(key !== 'FOGO'){

			total += scoreMap[key]

		}

	})

	/*
		当前人格分数
	*/

	const currentScore = scoreMap[result.value.code]

	/*
		交大浓度
	*/

	swjtuLevel.value = Math.floor(

		(currentScore / total) * 100

	)

	/*
		精神稳定度
	*/

	if(

		result.value.code === 'AFK'

		||

		result.value.code === 'ZZZZ'

		||

		result.value.code === 'MEOW'

	){

		mentalLevel.value = 20 + currentScore * 8

	}else{

		mentalLevel.value = 50 + currentScore * 6

	}

	/*
		早八存活率
	*/

	if(result.value.code === 'ZZZZ'){

		morningLevel.value = 5

	}else if(result.value.code === 'AFK'){

		morningLevel.value = 20

	}else if(result.value.code === 'SAVE'){

		morningLevel.value = 92

	}else if(result.value.code === 'OKAY'){

		morningLevel.value = 95

	}else{

		morningLevel.value = 60

	}

})

/*
	保存结果
*/

const saveImage = ()=>{

	uni.showToast({

		title:'长按截图保存即可',

		icon:'none'

	})

}

/*
	分享
*/

const shareResult = ()=>{

	uni.showModal({

		title:'分享你的结果',

		content:'快把你的精神状态发给朋友看看吧！',

		showCancel:false

	})

}

/*
	重新测试
*/

const restart = ()=>{

	/*
		清空缓存
	*/

	uni.removeStorageSync('answers')

	uni.reLaunch({

		url:'/pages/index/index'

	})

}

</script>

<style scoped>

page{

	background:#f5fff8;

}

/* 页面 */

.page{

	min-height:100vh;

	position:relative;

	overflow:hidden;

}

/* 背景 */

.bg{

	position:fixed;

	top:-200rpx;

	right:-200rpx;

	width:600rpx;

	height:600rpx;

	border-radius:50%;

	background:rgba(82,255,168,.25);

	filter:blur(120rpx);

}

.bg2{

	position:fixed;

	bottom:-200rpx;

	left:-200rpx;

	width:600rpx;

	height:600rpx;

	border-radius:50%;

	background:rgba(104,255,219,.18);

	filter:blur(120rpx);

}

/* 主体 */

.container{

	min-height:100vh;

	display:flex;

	justify-content:center;

	align-items:center;

	padding:40rpx;

	box-sizing:border-box;

	position:relative;

	z-index:2;

}

/* 卡片 */

.card{

	width:100%;

	padding:50rpx;

	border-radius:40rpx;

	background:rgba(255,255,255,.6);

	backdrop-filter:blur(30rpx);

	border:1px solid rgba(255,255,255,.7);

	box-shadow:
		0 20rpx 60rpx rgba(0,0,0,.08);

	text-align:center;

	box-sizing:border-box;

	overflow:hidden;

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

/* 顶部 */

.mini{

	font-size:24rpx;

	color:#7a7a7a;

	letter-spacing:4rpx;

}

/* 图片 */

.avatar{

	width:100%;

	aspect-ratio:340 / 480;

	height:auto;

	object-fit:contain;

	background:#fff;

	border-radius:30rpx;

	margin-top:40rpx;

	box-shadow:
		0 10rpx 40rpx rgba(0,0,0,.1);

}

/* 英文代码 */

.code{

	font-size:90rpx;

	font-weight:900;

	color:#18b566;

	letter-spacing:6rpx;

	margin-top:30rpx;

}

/* 中文名 */

.name{

	font-size:52rpx;

	margin-top:20rpx;

	font-weight:900;

	color:#111;

}

/* 描述 */

.desc{

	margin-top:40rpx;

	color:#444;

	line-height:58rpx;

	font-size:30rpx;

	white-space:pre-line;

}

/* 标签 */

.tags{

	display:flex;

	flex-wrap:wrap;

	justify-content:center;

	gap:20rpx;

	margin-top:40rpx;

}

.tag{

	padding:
		14rpx
		28rpx;

	background:#effff5;

	color:#18b566;

	border-radius:999px;

	font-size:24rpx;

	font-weight:700;

}

/* 状态 */

.status{

	margin-top:50rpx;

	background:rgba(255,255,255,.7);

	border-radius:30rpx;

	padding:36rpx;

	box-shadow:
		0 10rpx 30rpx rgba(0,0,0,.05);

}

.status-title{

	font-size:32rpx;

	font-weight:900;

	margin-bottom:30rpx;

	color:#111;

}

.status-item{

	display:flex;

	justify-content:space-between;

	margin-bottom:24rpx;

	font-size:28rpx;

	color:#444;

}

.status-item:last-child{

	margin-bottom:0;

}

/* quote */

.quote{

	margin-top:50rpx;

	font-size:36rpx;

	line-height:60rpx;

	color:#18b566;

	font-weight:700;

}

/* 系统 */

.system{

	margin-top:40rpx;

	padding:30rpx;

	border-radius:30rpx;

	background:rgba(82,255,168,.12);

	line-height:50rpx;

	font-size:28rpx;

	color:#3a3a3a;

}

/* 按钮 */

.btn-group{

	display:flex;

	gap:20rpx;

	margin-top:60rpx;

}

button{

	border:none;

}

/* 分享 */

.share-btn{

	flex:1;

	background:#fff;

	color:#222;

	border-radius:999px;

	font-size:30rpx;

	height:92rpx;

	line-height:92rpx;

	font-weight:800;

}

/* 保存 */

.save-btn{

	flex:1;

	background:linear-gradient(
		135deg,
		#5cffb1,
		#2fe0b8
	);

	color:white;

	border-radius:999px;

	font-size:30rpx;

	height:92rpx;

	line-height:92rpx;

	font-weight:800;

	box-shadow:
		0 12rpx 30rpx rgba(60,255,170,.35);

}

/* 重测 */

.retry-btn{

	margin-top:26rpx;

	background:#111;

	color:white;

	border-radius:999px;

	font-size:30rpx;

	height:92rpx;

	line-height:92rpx;

	font-weight:800;

}

/* footer */

.footer{

	margin-top:60rpx;

	font-size:24rpx;

	color:#8a8a8a;

	line-height:44rpx;

	padding-bottom:20rpx;

}

</style>