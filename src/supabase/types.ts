export const json = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
} as any

export type Json = typeof json

export type ProfileRole = 'customer' | 'admin'

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'packed'
  | 'shipped'
  | 'delivered'
  | 'cancelled'
  | 'return_requested'
  | 'refunded'

export type PaymentMethod = 'online' | 'cod' | 'enquiry'
export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded' | 'cod'
export type ReviewStatus = 'pending' | 'approved' | 'rejected'

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          name: string
          phone: string | null
          role: ProfileRole
          created_at: string
        }
        Insert: {
          id: string
          email: string
          name: string
          phone?: string | null
          role?: ProfileRole
          created_at?: string
        }
        Update: {
          id?: string
          email?: string
          name?: string
          phone?: string | null
          role?: ProfileRole
          created_at?: string
        }
      }
      addresses: {
        Row: {
          id: string
          user_id: string
          label: string
          full_name: string
          phone: string
          line1: string
          line2: string | null
          city: string
          district: string | null
          state: string
          pincode: string
          country: string
          is_default: boolean
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          label?: string
          full_name: string
          phone: string
          line1: string
          line2?: string | null
          city: string
          district?: string | null
          state: string
          pincode: string
          country?: string
          is_default?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          label?: string
          full_name?: string
          phone?: string
          line1?: string
          line2?: string | null
          city?: string
          district?: string | null
          state?: string
          pincode?: string
          country?: string
          is_default?: boolean
          created_at?: string
        }
      }
      products: {
        Row: {
          id: number
          slug: string
          name: string
          category: string
          description: string | null
          use_text: string | null
          ingredients: string | null
          safety: string | null
          size: string
          price: number
          mrp: number
          image: string
          gallery: string[]
          active: boolean
          featured: boolean
          featured_order: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: number
          slug: string
          name: string
          category: string
          description?: string | null
          use_text?: string | null
          ingredients?: string | null
          safety?: string | null
          size: string
          price: number
          mrp: number
          image: string
          gallery?: string[]
          active?: boolean
          featured?: boolean
          featured_order?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: number
          slug?: string
          name?: string
          category?: string
          description?: string | null
          use_text?: string | null
          ingredients?: string | null
          safety?: string | null
          size?: string
          price?: number
          mrp?: number
          image?: string
          gallery?: string[]
          active?: boolean
          featured?: boolean
          featured_order?: number
          created_at?: string
          updated_at?: string
        }
      }
      inventory: {
        Row: {
          product_id: number
          stock: number
          low_threshold: number
          updated_at: string
        }
        Insert: {
          product_id: number
          stock?: number
          low_threshold?: number
          updated_at?: string
        }
        Update: {
          product_id?: number
          stock?: number
          low_threshold?: number
          updated_at?: string
        }
      }
      orders: {
        Row: {
          id: number
          order_number: string
          user_id: string | null
          customer_name: string
          customer_email: string
          customer_phone: string | null
          shipping_name: string
          shipping_phone: string
          shipping_line1: string
          shipping_line2: string | null
          shipping_city: string
          shipping_district: string | null
          shipping_state: string
          shipping_pincode: string
          shipping_country: string
          billing_same_as_shipping: boolean
          billing_line1: string | null
          billing_line2: string | null
          billing_city: string | null
          billing_state: string | null
          billing_pincode: string | null
          billing_country: string | null
          payment_method: PaymentMethod
          payment_status: PaymentStatus
          razorpay_order_id: string | null
          razorpay_payment_id: string | null
          razorpay_signature: string | null
          subtotal: number
          shipping_charge: number
          discount_amount: number
          coupon_code: string | null
          total: number
          status: OrderStatus
          notes: string | null
          ip_address: string | null
          user_agent: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: number
          order_number: string
          user_id?: string | null
          customer_name: string
          customer_email: string
          customer_phone?: string | null
          shipping_name: string
          shipping_phone: string
          shipping_line1: string
          shipping_line2?: string | null
          shipping_city: string
          shipping_district?: string | null
          shipping_state: string
          shipping_pincode: string
          shipping_country?: string
          billing_same_as_shipping?: boolean
          billing_line1?: string | null
          billing_line2?: string | null
          billing_city?: string | null
          billing_state?: string | null
          billing_pincode?: string | null
          billing_country?: string | null
          payment_method?: PaymentMethod
          payment_status?: PaymentStatus
          razorpay_order_id?: string | null
          razorpay_payment_id?: string | null
          razorpay_signature?: string | null
          subtotal: number
          shipping_charge?: number
          discount_amount?: number
          coupon_code?: string | null
          total: number
          status?: OrderStatus
          notes?: string | null
          ip_address?: string | null
          user_agent?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: number
          order_number?: string
          user_id?: string | null
          customer_name?: string
          customer_email?: string
          customer_phone?: string | null
          shipping_name?: string
          shipping_phone?: string
          shipping_line1?: string
          shipping_line2?: string | null
          shipping_city?: string
          shipping_district?: string | null
          shipping_state?: string
          shipping_pincode?: string
          shipping_country?: string
          billing_same_as_shipping?: boolean
          billing_line1?: string | null
          billing_line2?: string | null
          billing_city?: string | null
          billing_state?: string | null
          billing_pincode?: string | null
          billing_country?: string | null
          payment_method?: PaymentMethod
          payment_status?: PaymentStatus
          razorpay_order_id?: string | null
          razorpay_payment_id?: string | null
          razorpay_signature?: string | null
          subtotal?: number
          shipping_charge?: number
          discount_amount?: number
          coupon_code?: string | null
          total?: number
          status?: OrderStatus
          notes?: string | null
          ip_address?: string | null
          user_agent?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      order_items: {
        Row: {
          id: number
          order_id: number
          product_id: number | null
          product_name: string
          product_slug: string | null
          product_image: string | null
          size: string | null
          unit_price: number
          mrp: number | null
          qty: number
          line_total: number
        }
        Insert: {
          id?: number
          order_id: number
          product_id?: number | null
          product_name: string
          product_slug?: string | null
          product_image?: string | null
          size?: string | null
          unit_price: number
          mrp?: number | null
          qty: number
          line_total: number
        }
        Update: {
          id?: number
          order_id?: number
          product_id?: number | null
          product_name?: string
          product_slug?: string | null
          product_image?: string | null
          size?: string | null
          unit_price?: number
          mrp?: number | null
          qty?: number
          line_total?: number
        }
      }
      reviews: {
        Row: {
          id: number
          product_id: number
          user_id: string | null
          customer_name: string
          rating: number
          title: string | null
          body: string
          verified_purchase: boolean
          status: ReviewStatus
          ai_polished: boolean
          created_at: string
        }
        Insert: {
          id?: number
          product_id: number
          user_id?: string | null
          customer_name: string
          rating: number
          title?: string | null
          body: string
          verified_purchase?: boolean
          status?: ReviewStatus
          ai_polished?: boolean
          created_at?: string
        }
        Update: {
          id?: number
          product_id?: number
          user_id?: string | null
          customer_name?: string
          rating?: number
          title?: string | null
          body?: string
          verified_purchase?: boolean
          status?: ReviewStatus
          ai_polished?: boolean
          created_at?: string
        }
      }
      coupons: {
        Row: {
          id: number
          code: string
          type: string
          value: number
          min_amount: number
          max_discount: number | null
          usage_limit: number | null
          used_count: number
          active: boolean
          starts_at: string | null
          expires_at: string | null
        }
        Insert: {
          id?: number
          code: string
          type: string
          value: number
          min_amount?: number
          max_discount?: number | null
          usage_limit?: number | null
          used_count?: number
          active?: boolean
          starts_at?: string | null
          expires_at?: string | null
        }
        Update: {
          id?: number
          code?: string
          type?: string
          value?: number
          min_amount?: number
          max_discount?: number | null
          usage_limit?: number | null
          used_count?: number
          active?: boolean
          starts_at?: string | null
          expires_at?: string | null
        }
      }
      site_settings: {
        Row: {
          key: string
          value: Json
          updated_at: string
        }
        Insert: {
          key: string
          value: Json
          updated_at?: string
        }
        Update: {
          key?: string
          value?: Json
          updated_at?: string
        }
      }
      hero_banners: {
        Row: {
          id: number
          title: string
          subtitle: string | null
          image: string
          link: string | null
          link_text: string | null
          active: boolean
          sort_order: number
          created_at: string
        }
        Insert: {
          id?: number
          title: string
          subtitle?: string | null
          image: string
          link?: string | null
          link_text?: string | null
          active?: boolean
          sort_order?: number
          created_at?: string
        }
        Update: {
          id?: number
          title?: string
          subtitle?: string | null
          image?: string
          link?: string | null
          link_text?: string | null
          active?: boolean
          sort_order?: number
          created_at?: string
        }
      }
    }
  }
}
