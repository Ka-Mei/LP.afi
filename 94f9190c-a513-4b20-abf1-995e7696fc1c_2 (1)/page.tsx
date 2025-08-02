
'use client';
import Link from 'next/link';
import { useState } from 'react';

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* ヘッダー */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="font-['Pacifico'] text-2xl text-pink-600">SNS Affiliate Master</div>
        </div>
      </header>

      {/* メインビジュアル */}
      <section className="py-12 px-4 bg-gradient-to-br from-pink-50 to-purple-50">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block bg-pink-100 text-pink-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
            ✨ 完全無料で学べる7日間講座 ✨
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">
            ゼロから始める<br />
            <span className="text-pink-600">SNSアフィリエイト講座</span><br />
            <span className="text-2xl md:text-3xl text-navy-700">【7日間実践型カリキュラム】</span>
          </h1>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            SNS経験はあるけれど収益化できていない方へ。<br />
            AIツールを活用して、最短1週間でアフィリエイト収益化の準備を整えましょう！
          </p>
          <div className="mb-8">
            <img 
              src="https://readdy.ai/api/search-image?query=Young%20Japanese%20woman%20working%20on%20smartphone%20and%20laptop%2C%20social%20media%20marketing%2C%20affiliate%20marketing%20concept%2C%20bright%20and%20cheerful%20atmosphere%2C%20modern%20workspace%2C%20Instagram%20and%20social%20media%20icons%20visible%2C%20success%20and%20empowerment%20theme%2C%20clean%20white%20background%20with%20soft%20pink%20accents&width=600&height=400&seq=hero_sns001&orientation=landscape"
              alt="SNSアフィリエイトで成功する女性"
              className="w-full max-w-2xl mx-auto rounded-2xl shadow-xl object-cover object-top"
            />
          </div>
          <button className="!rounded-button bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white px-10 py-4 text-lg font-bold transition-all duration-300 shadow-lg hover:shadow-xl mb-4">
            今すぐ無料で参加する
          </button>
          <div className="text-sm text-gray-500">
            ※LINEで学習コンテンツをお届けします
          </div>
        </div>
      </section>

      {/* Before/After セクション */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">この講座で得られる未来</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gray-50 rounded-2xl p-8 relative">
              <div className="absolute -top-3 left-6 bg-gray-400 text-white px-4 py-1 rounded-full text-sm font-bold">
                BEFORE
              </div>
              <h3 className="text-xl font-bold text-gray-700 mb-6 mt-4">今のあなた</h3>
              <ul className="space-y-4">
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-gray-400 rounded-full mt-3"></div>
                  <span className="text-gray-600">SNSは使えるけど、お金に繋がらない</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-gray-400 rounded-full mt-3"></div>
                  <span className="text-gray-600">アフィリエイトって難しそう...</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-gray-400 rounded-full mt-3"></div>
                  <span className="text-gray-600">何から始めればいいか分からない</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-gray-400 rounded-full mt-3"></div>
                  <span className="text-gray-600">毎月の収入に不安がある</span>
                </li>
              </ul>
            </div>
            
            <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl p-8 relative">
              <div className="absolute -top-3 left-6 bg-gradient-to-r from-pink-500 to-purple-600 text-white px-4 py-1 rounded-full text-sm font-bold">
                AFTER
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-6 mt-4">7日後のあなた</h3>
              <ul className="space-y-4">
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-pink-500 rounded-full mt-3"></div>
                  <span className="text-gray-700">SNSで収益化の仕組みが理解できている</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-pink-500 rounded-full mt-3"></div>
                  <span className="text-gray-700">AIツールを使って効率的に投稿作成</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-pink-500 rounded-full mt-3"></div>
                  <span className="text-gray-700">実際にアフィリエイト案件を掲載済み</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-pink-500 rounded-full mt-3"></div>
                  <span className="text-gray-700">副収入への第一歩を踏み出している</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 対象者セクション */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">こんな方におすすめです</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mb-4 overflow-hidden">
                <img 
                  src="https://readdy.ai/api/search-image?query=icon%2C%203D%20cartoon%20style%20smartphone%20with%20social%20media%20icons%2C%20Instagram%20and%20social%20apps%2C%20the%20icon%20should%20take%20up%2070%25%20of%20the%20frame%2C%20vibrant%20pink%20colors%20with%20soft%20gradients%2C%20minimalist%20design%2C%20smooth%20rounded%20shapes%2C%20subtle%20shading%2C%20no%20outlines%2C%20centered%20composition%2C%20isolated%20on%20white%20background%2C%20playful%20and%20friendly%20aesthetic&width=100&height=100&seq=target001&orientation=squarish"
                  alt="SNS経験"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">SNS経験はあるけれど...</h3>
              <p className="text-gray-600 text-sm">インスタやThreadsは使えるけど、収益化に繋げられていない</p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-4 overflow-hidden">
                <img 
                  src="https://readdy.ai/api/search-image?query=icon%2C%203D%20cartoon%20style%20working%20woman%20with%20laptop%2C%20side%20hustle%20concept%2C%20the%20icon%20should%20take%20up%2070%25%20of%20the%20frame%2C%20vibrant%20purple%20colors%20with%20soft%20gradients%2C%20minimalist%20design%2C%20smooth%20rounded%20shapes%2C%20subtle%20shading%2C%20no%20outlines%2C%20centered%20composition%2C%20isolated%20on%20white%20background%2C%20playful%20and%20friendly%20aesthetic&width=100&height=100&seq=target002&orientation=squarish"
                  alt="副業"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">副業で収入を増やしたい</h3>
              <p className="text-gray-600 text-sm">本業以外の収入源を作って、経済的な安心を得たい</p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4 overflow-hidden">
                <img 
                  src="https://readdy.ai/api/search-image?query=icon%2C%203D%20cartoon%20style%20AI%20robot%20and%20ChatGPT%20concept%2C%20artificial%20intelligence%20tools%2C%20the%20icon%20should%20take%20up%2070%25%20of%20the%20frame%2C%20vibrant%20blue%20colors%20with%20soft%20gradients%2C%20minimalist%20design%2C%20smooth%20rounded%20shapes%2C%20subtle%20shading%2C%20no%20outlines%2C%20centered%20composition%2C%20isolated%20on%20white%20background%2C%20playful%20and%20friendly%20aesthetic&width=100&height=100&seq=target003&orientation=squarish"
                  alt="AIツール"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">AIツールを活用したい</h3>
              <p className="text-gray-600 text-sm">ChatGPTやCanvaなどのツールで効率的に作業したい</p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4 overflow-hidden">
                <img 
                  src="https://readdy.ai/api/search-image?query=icon%2C%203D%20cartoon%20style%20beginner%20friendly%20book%20with%20graduation%20cap%2C%20learning%20concept%2C%20the%20icon%20should%20take%20up%2070%25%20of%20the%20frame%2C%20vibrant%20green%20colors%20with%20soft%20gradients%2C%20minimalist%20design%2C%20smooth%20rounded%20shapes%2C%20subtle%20shading%2C%20no%20outlines%2C%20centered%20composition%2C%20isolated%20on%20white%20background%2C%20playful%20and%20friendly%20aesthetic&width=100&height=100&seq=target004&orientation=squarish"
                  alt="初心者歓迎"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">アフィリエイト初心者</h3>
              <p className="text-gray-600 text-sm">アフィリエイトの仕組みから丁寧に学びたい</p>
            </div>
          </div>
        </div>
      </section>

      {/* 7日間カリキュラム */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">7日間の学習カリキュラム</h2>
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-pink-50 to-pink-100 rounded-2xl p-6 border-l-4 border-pink-500">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-pink-500 rounded-full flex items-center justify-center text-white font-bold">
                  1
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">DAY1: アフィリエイトの基礎知識とマインドセット</h3>
                  <p className="text-sm text-gray-600">仕組みを理解して、成功への土台を作りましょう</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-50 to-purple-100 rounded-2xl p-6 border-l-4 border-purple-500">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                  2
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">DAY2: ジャンル選定と稼ぎやすい案件の選び方</h3>
                  <p className="text-sm text-gray-600">GPTsを使って実際に案件選定を体験します</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-6 border-l-4 border-blue-500">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                  3
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">DAY3: インスタ＆Threadsアカウント設計</h3>
                  <p className="text-sm text-gray-600">ポスト戦略とMonetrack即提携の方法をお教えします</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-2xl p-6 border-l-4 border-green-500">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white font-bold">
                  4
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">DAY4: インスタ投稿制作とA8登録</h3>
                  <p className="text-sm text-gray-600">GPTs＋Canvaで効率的な投稿作成をマスターします</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-orange-50 to-orange-100 rounded-2xl p-6 border-l-4 border-orange-500">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold">
                  5
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">DAY5: ASP登録と媒体審査突破のコツ</h3>
                  <p className="text-sm text-gray-600">案件精査と成果地点を意識した戦略を学びます</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-indigo-50 to-indigo-100 rounded-2xl p-6 border-l-4 border-indigo-500">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-indigo-500 rounded-full flex items-center justify-center text-white font-bold">
                  6
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">DAY6: アカウント運用と案件掲載</h3>
                  <p className="text-sm text-gray-600">複数アカウント作成方法と効果的な運用法を学びます</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-teal-50 to-teal-100 rounded-2xl p-6 border-l-4 border-teal-500">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-teal-500 rounded-full flex items-center justify-center text-white font-bold">
                  7
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">DAY7: プロ運用術</h3>
                  <p className="text-sm text-gray-600">管理画面・インプレッション・分析方法をマスターします</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 rounded-2xl p-6 border-l-4 border-yellow-500">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center text-white font-bold">
                  X
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">DAYX: 講座をアフィリエイトする方法</h3>
                  <p className="text-sm text-gray-600">紹介報酬を得て、さらなる収益アップを目指しましょう</p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <button className="!rounded-button bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white px-10 py-4 text-lg font-bold transition-all duration-300 shadow-lg hover:shadow-xl">
              今すぐ7日間講座に参加する
            </button>
          </div>
        </div>
      </section>

      {/* 講座の特徴・メリット */}
      <section className="py-16 bg-gradient-to-br from-pink-50 to-purple-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">講座の特徴・メリット</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="w-20 h-20 mx-auto mb-6 overflow-hidden">
                <img 
                  src="https://readdy.ai/api/search-image?query=icon%2C%203D%20cartoon%20style%20free%20gift%20box%20with%20ribbon%2C%20completely%20free%20concept%2C%20the%20icon%20should%20take%20up%2070%25%20of%20the%20frame%2C%20vibrant%20green%20colors%20with%20soft%20gradients%2C%20minimalist%20design%2C%20smooth%20rounded%20shapes%2C%20subtle%20shading%2C%20no%20outlines%2C%20centered%20composition%2C%20isolated%20on%20white%20background%2C%20playful%20and%20friendly%20aesthetic&width=120&height=120&seq=feature001&orientation=squarish"
                  alt="完全無料"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">完全無料で学習</h3>
              <p className="text-gray-600 leading-relaxed">
                7日間の講座内容はすべて無料。追加費用は一切かかりません。
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="w-20 h-20 mx-auto mb-6 overflow-hidden">
                <img 
                  src="https://readdy.ai/api/search-image?query=icon%2C%203D%20cartoon%20style%20step%20by%20step%20ladder%2C%20daily%20progress%20concept%2C%20the%20icon%20should%20take%20up%2070%25%20of%20the%20frame%2C%20vibrant%20blue%20colors%20with%20soft%20gradients%2C%20minimalist%20design%2C%20smooth%20rounded%20shapes%2C%20subtle%20shading%2C%20no%20outlines%2C%20centered%20composition%2C%20isolated%20on%20white%20background%2C%20playful%20and%20friendly%20aesthetic&width=120&height=120&seq=feature002&orientation=squarish"
                  alt="1日1ステップ"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">1日1ステップで無理なく</h3>
              <p className="text-gray-600 leading-relaxed">
                毎日少しずつ進むだけで、確実にスキルが身に付きます。
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="w-20 h-20 mx-auto mb-6 overflow-hidden">
                <img 
                  src="https://readdy.ai/api/search-image?query=icon%2C%203D%20cartoon%20style%20AI%20robot%20with%20tools%2C%20automation%20and%20efficiency%20concept%2C%20the%20icon%20should%20take%20up%2070%25%20of%20the%20frame%2C%20vibrant%20purple%20colors%20with%20soft%20gradients%2C%20minimalist%20design%2C%20smooth%20rounded%20shapes%2C%20subtle%20shading%2C%20no%20outlines%2C%20centered%20composition%2C%20isolated%20on%20white%20background%2C%20playful%20and%20friendly%20aesthetic&width=120&height=120&seq=feature003&orientation=squarish"
                  alt="AIツール活用"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">AIツール完全活用</h3>
              <p className="text-gray-600 leading-relaxed">
                ChatGPT、Canvaなど無料ツールで効率化を実現します。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 受講生の声 */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">受講生の声</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-pink-50 to-pink-100 rounded-2xl p-8">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-12 h-12 bg-pink-200 rounded-full flex items-center justify-center">
                  <span className="font-bold text-pink-800">美香</span>
                </div>
                <div>
                  <div className="font-semibold text-gray-900">田中 美香さん（32歳・会社員）</div>
                  <div className="text-sm text-gray-600">受講後1ヶ月で初収益達成</div>
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed">
                「インスタはやってたけど、まさかお金に繋がるなんて思いませんでした！AIツールの使い方も分かって、投稿作成が楽しくなりました。初収益の時は本当に嬉しかったです♪」
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-8">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-12 h-12 bg-purple-200 rounded-full flex items-center justify-center">
                  <span className="font-bold text-purple-800">えみ</span>
                </div>
                <div>
                  <div className="font-semibold text-gray-900">佐藤 恵美さん（28歳・主婦）</div>
                  <div className="text-sm text-gray-600">受講後2ヶ月で月3万円達成</div>
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed">
                「子育ての合間にできる副業を探していました。7日間で基礎がしっかり身に付いて、今では月3万円の安定収入に。家計の足しになって本当に助かってます！」
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 実績数字 */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">講座実績</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-white rounded-2xl shadow-lg">
              <div className="text-4xl font-bold text-pink-600 mb-2">850+</div>
              <div className="text-gray-700">受講生数</div>
            </div>
            <div className="text-center p-6 bg-white rounded-2xl shadow-lg">
              <div className="text-4xl font-bold text-purple-600 mb-2">92%</div>
              <div className="text-gray-700">完走率</div>
            </div>
            <div className="text-center p-6 bg-white rounded-2xl shadow-lg">
              <div className="text-4xl font-bold text-blue-600 mb-2">78%</div>
              <div className="text-gray-700">初収益達成率</div>
            </div>
          </div>
        </div>
      </section>

      {/* よくある質問（簡易版） */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">よくあるご質問</h2>
          <div className="space-y-6">
            <div className="bg-gray-50 rounded-2xl p-6">
              <h3 className="font-bold text-gray-900 mb-3">Q. 本当に完全無料ですか？</h3>
              <p className="text-gray-700">はい、7日間の講座内容は完全無料です。追加料金は一切発生しません。</p>
            </div>
            
            <div className="bg-gray-50 rounded-2xl p-6">
              <h3 className="font-bold text-gray-900 mb-3">Q. SNS初心者でも大丈夫ですか？</h3>
              <p className="text-gray-700">インスタやThreadsの基本的な使い方が分かれば大丈夫です。アフィリエイトは初心者でも問題ありません。</p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-6">
              <h3 className="font-bold text-gray-900 mb-3">Q. どのくらいで収益が出ますか？</h3>
              <p className="text-gray-700">個人差はありますが、受講生の約78%が講座終了後1〜3ヶ月以内に初収益を達成しています。</p>
            </div>
          </div>
        </div>
      </section>

      {/* 最終CTA */}
      <section className="py-20 bg-gradient-to-br from-pink-500 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">今すぐSNSアフィリエイトを始めませんか？</h2>
          <p className="text-xl mb-8 opacity-90">
            完全無料の7日間講座で、あなたのSNSを収益化しましょう！
          </p>
          <div className="mb-8">
            <div className="inline-block bg-white/20 rounded-2xl px-8 py-6">
              <div className="text-2xl font-bold mb-2">🎁 今だけ特典付き 🎁</div>
              <div className="text-lg opacity-90">受講者限定！アフィリエイト成功テンプレート集</div>
            </div>
          </div>
          <button className="!rounded-button bg-white hover:bg-gray-100 text-pink-600 px-12 py-5 text-xl font-bold transition-all duration-300 shadow-lg hover:shadow-xl mb-6">
            LINE登録で今すぐ講座をスタート
          </button>
          <div className="text-sm opacity-75 space-y-2">
            <p>※登録後すぐにDAY1の内容をお送りします</p>
            <p>※いつでも配信停止できます</p>
          </div>
        </div>
      </section>

      {/* フッター */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center">
            <div className="font-['Pacifico'] text-2xl mb-6">SNS Affiliate Master</div>
            <div className="space-y-2 text-gray-400 text-sm">
              <p>© 2024 SNS Affiliate Master. All rights reserved.</p>
              <div className="flex justify-center space-x-4">
                <span>特定商取引法に基づく表記</span>
                <span>|</span>
                <span>プライバシーポリシー</span>
                <span>|</span>
                <span>利用規約</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
