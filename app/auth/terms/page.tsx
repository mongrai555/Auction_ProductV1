'use client';

import { useState } from 'react';

export default function TermsAndPrivacyPage() {
  const [activeTab, setActiveTab] = useState<'terms' | 'privacy'>('terms');

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white shadow rounded-lg">
          {/* Tab Navigation */}
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex">
              <button
                onClick={() => setActiveTab('terms')}
                className={`py-4 px-6 border-b-2 font-medium text-sm ${
                  activeTab === 'terms'
                    ? 'border-indigo-500 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                เงื่อนไขการใช้งาน
              </button>
              <button
                onClick={() => setActiveTab('privacy')}
                className={`py-4 px-6 border-b-2 font-medium text-sm ${
                  activeTab === 'privacy'
                    ? 'border-indigo-500 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                นโยบายความเป็นส่วนตัว
              </button>
            </nav>
          </div>

          {/* Terms of Service */}
          {activeTab === 'terms' && (
            <div className="p-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-6">เงื่อนไขการใช้งาน</h1>
              <div className="prose max-w-none">
                <p className="text-gray-600 mb-4">อัปเดตล่าสุด: {new Date().toLocaleDateString('th-TH')}</p>
                
                <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">1. การยอมรับเงื่อนไข</h2>
                <p className="text-gray-700 mb-4">
                  การใช้บริการ Auction Platform ถือว่าคุณยอมรับและตกลงที่จะปฏิบัติตามเงื่อนไขการใช้งานนี้ทั้งหมด หากคุณไม่ยอมรับเงื่อนไขเหล่านี้ กรุณาอย่าใช้บริการของเรา
                </p>

                <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">2. การสมัครสมาชิกและบัญชีผู้ใช้</h2>
                <ul className="list-disc pl-6 text-gray-700 mb-4">
                  <li>คุณต้องมีอายุไม่ต่ำกว่า 18 ปี หรือได้รับอนุญาตจากผู้ปกครอง</li>
                  <li>ข้อมูลที่ให้ในการสมัครสมาชิกต้องถูกต้องและเป็นปัจจุบัน</li>
                  <li>คุณมีหน้าที่รักษาความปลอดภัยของบัญชีผู้ใช้ของคุณ</li>
                  <li>การใช้บัญชีผู้ใช้งานผิดกฎหมายหรือละเมิดเงื่อนไขอาจถูกระงับหรือยกเลิก</li>
                </ul>

                <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">3. การประมูล</h2>
                <ul className="list-disc pl-6 text-gray-700 mb-4">
                  <li>การเสนอราคาเป็นข้อผูกพันทางกฎหมาย</li>
                  <li>ผู้ชนะการประมูลมีหน้าที่ชำระเงินตามกำหนด</li>
                  <li>ผู้ขายต้องส่งมอบสินค้าตามคำอธิบายและในสภาพที่ระบุไว้</li>
                  <li>การยกเลิกการประมูลหลังจากมีผู้ชนะแล้วอาจมีค่าปรับ</li>
                </ul>

                <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">4. การชำระเงินและค่าธรรมเนียม</h2>
                <ul className="list-disc pl-6 text-gray-700 mb-4">
                  <li>การชำระเงินต้องดำเนินการภายในระยะเวลาที่กำหนด</li>
                  <li>เราคิดค่าธรรมเนียมการขายตามอัตราที่ประกาศไว้</li>
                  <li>ค่าธรรมเนียมที่ชำระแล้วไม่สามารถขอคืนได้</li>
                </ul>

                <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">5. ข้อห้ามและการใช้งานที่ไม่เหมาะสม</h2>
                <ul className="list-disc pl-6 text-gray-700 mb-4">
                  <li>ห้ามขายสินค้าผิดกฎหมายหรือละเมิดลิขสิทธิ์</li>
                  <li>ห้ามการกระทำที่เป็นการฉ้อโกงหรือหลอกลวง</li>
                  <li>ห้ามใช้ระบบอัตโนมัติในการเสนอราคา (bot bidding)</li>
                  <li>ห้ามสร้างบัญชีปลอมหรือใช้ชื่อปลอม</li>
                </ul>

                <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">6. ความรับผิดชอบ</h2>
                <p className="text-gray-700 mb-4">
                  เราทำหน้าที่เป็นแพลตฟอร์มเท่านั้น ไม่รับผิดชอบต่อการซื้อขายระหว่างผู้ใช้ คุณภาพสินค้า หรือข้อพิพาทที่เกิดขึ้น ผู้ใช้มีความรับผิดชอบในการตรวจสอบและดำเนินการด้วยตนเอง
                </p>

                <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">7. การแก้ไขเงื่อนไข</h2>
                <p className="text-gray-700 mb-4">
                  เราขอสงวนสิทธิ์ในการแก้ไขเงื่อนไขการใช้งานได้ตลอดเวลา โดยจะแจ้งให้ทราบล่วงหน้าผ่านทางเว็บไซต์
                </p>

                <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">8. การติดต่อ</h2>
                <p className="text-gray-700 mb-4">
                  หากมีคำถามเกี่ยวกับเงื่อนไขการใช้งาน กรุณาติดต่อเราที่ support@auctionplatform.com
                </p>
              </div>
            </div>
          )}

          {/* Privacy Policy */}
          {activeTab === 'privacy' && (
            <div className="p-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-6">นโยบายความเป็นส่วนตัว</h1>
              <div className="prose max-w-none">
                <p className="text-gray-600 mb-4">อัปเดตล่าสุด: {new Date().toLocaleDateString('th-TH')}</p>
                
                <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">1. ข้อมูลที่เราเก็บรวบรวม</h2>
                <ul className="list-disc pl-6 text-gray-700 mb-4">
                  <li><strong>ข้อมูลส่วนบุคคล:</strong> ชื่อ-นามสกุล อีเมล เบอร์โทรศัพท์</li>
                  <li><strong>ข้อมูลการใช้งาน:</strong> การเข้าชม การประมูล ประวัติการซื้อขาย</li>
                  <li><strong>ข้อมูลทางเทคนิค:</strong> IP address, browser type, device information</li>
                  <li><strong>ข้อมูลการชำระเงิน:</strong> ข้อมูลบัตรเครดิต บัญชีธนาคาร (เข้ารหัสอย่างปลอดภัย)</li>
                </ul>

                <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">2. วัตถุประสงค์การใช้ข้อมูล</h2>
                <ul className="list-disc pl-6 text-gray-700 mb-4">
                  <li>ให้บริการประมูลและอำนวยความสะดวกในการซื้อขาย</li>
                  <li>ยืนยันตัวตนและป้องกันการฉ้อโกง</li>
                  <li>ส่งการแจ้งเตือนและข้อมูลสำคัญ</li>
                  <li>ปรับปรุงและพัฒนาบริการ</li>
                  <li>ปฏิบัติตามกฎหมายและระเบียบข้อบังคับ</li>
                </ul>

                <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">3. การแชร์ข้อมูล</h2>
                <p className="text-gray-700 mb-4">
                  เราจะไม่เปิดเผยข้อมูลส่วนบุคคลของคุณให้แก่บุคคลที่สาม ยกเว้น:
                </p>
                <ul className="list-disc pl-6 text-gray-700 mb-4">
                  <li>เมื่อได้รับความยินยอมจากคุณ</li>
                  <li>เพื่อปฏิบัติตามกฎหมายหรือคำสั่งศาล</li>
                  <li>ให้กับพันธมิตรที่จำเป็นต่อการให้บริการ (ภายใต้ข้อตกลงรักษาความลับ)</li>
                  <li>ป้องกันการฉ้อโกงหรือกิจกรรมผิดกฎหมาย</li>
                </ul>

                <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">4. ความปลอดภัยของข้อมูล</h2>
                <ul className="list-disc pl-6 text-gray-700 mb-4">
                  <li>ใช้การเข้ารหัส SSL/TLS ในการส่งผ่านข้อมูล</li>
                  <li>จัดเก็บข้อมูลในเซิร์ฟเวอร์ที่ปลอดภัย</li>
                  <li>จำกัดการเข้าถึงข้อมูลเฉพาะบุคลากรที่จำเป็น</li>
                  <li>สำรองข้อมูลและมีแผนฟื้นฟูในกรณีฉุกเฉิน</li>
                </ul>

                <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">5. การใช้ cookies</h2>
                <p className="text-gray-700 mb-4">
                  เราใช้ cookies เพื่อปรับปรุงประสบการณ์การใช้งาน จดจำการตั้งค่า และวิเคราะห์การใช้งานเว็บไซต์ คุณสามารถปิดการใช้งาน cookies ได้ในเบราว์เซอร์ แต่อาจส่งผลต่อการใช้งานบางฟีเจอร์
                </p>

                <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">6. สิทธิของผู้ใช้ข้อมูล</h2>
                <ul className="list-disc pl-6 text-gray-700 mb-4">
                  <li><strong>สิทธิในการเข้าถึง:</strong> ขอดูข้อมูลส่วนบุคคลที่เราเก็บรวบรวม</li>
                  <li><strong>สิทธิในการแก้ไข:</strong> ขอแก้ไขข้อมูลที่ไม่ถูกต้องหรือไม่เป็นปัจจุบัน</li>
                  <li><strong>สิทธิในการลบ:</strong> ขอลบข้อมูลส่วนบุคคล (ภายใต้เงื่อนไขตามกฎหมาย)</li>
                  <li><strong>สิทธิในการคัดค้าน:</strong> คัดค้านการประมวลผลข้อมูลในบางกรณี</li>
                </ul>

                <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">7. การเก็บรักษาข้อมูล</h2>
                <p className="text-gray-700 mb-4">
                  เราจะเก็บรักษาข้อมูลส่วนบุคคลของคุณเฉพาะระยะเวลาที่จำเป็นตามวัตถุประสงค์หรือตามกฎหมายกำหนด เมื่อสิ้นสุดระยะเวลาจะทำการลบหรือทำลายข้อมูลอย่างปลอดภัย
                </p>

                <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">8. การติดต่อเรื่องความเป็นส่วนตัว</h2>
                <p className="text-gray-700 mb-4">
                  หากมีคำถามหรือข้อกังวลเกี่ยวกับนโยบายความเป็นส่วนตัว กรุณาติดต่อเราที่:
                </p>
                <ul className="list-disc pl-6 text-gray-700 mb-4">
                  <li>อีเมล: privacy@auctionplatform.com</li>
                  <li>โทรศัพท์: 02-xxx-xxxx</li>
                  <li>ที่อยู่: [ที่อยู่บริษัท]</li>
                </ul>

                <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">9. การแก้ไขนโยบาย</h2>
                <p className="text-gray-700 mb-4">
                  เราอาจปรับปรุงนโยบายความเป็นส่วนตัวนี้เป็นครั้งคราว การเปลี่ยนแปลงจะมีผลทันทีที่ประกาศบนเว็บไซต์ เราขอแนะนำให้ตรวจสอบนโยบายนี้เป็นประจำ
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}